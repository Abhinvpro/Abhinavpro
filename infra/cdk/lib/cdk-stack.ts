import * as path from "node:path";
import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";
import * as cognito from "aws-cdk-lib/aws-cognito";
import * as apigateway from "aws-cdk-lib/aws-apigateway";
import * as lambda from "aws-cdk-lib/aws-lambda";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";

export class BackendStack extends cdk.Stack {
  private readonly functionsDir: string;

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    this.functionsDir = path.join(__dirname, "..", "..", "functions", "src");

    const userPool = new cognito.UserPool(this, "NimbusUserPool", {
      selfSignUpEnabled: true,
      signInAliases: { email: true },
      autoVerify: { email: true },
      passwordPolicy: {
        minLength: 8,
        requireDigits: true,
        requireLowercase: true,
        requireSymbols: false,
        requireUppercase: true,
      },
    });

    const userPoolClient = userPool.addClient("NimbusUserPoolClient", {
      authFlows: {
        userSrp: true,
      },
      generateSecret: false,
      preventUserExistenceErrors: true,
    });

    const usersTable = new dynamodb.Table(this, "UsersTable", {
      partitionKey: { name: "userId", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      pointInTimeRecovery: true,
    });

    const testsTable = new dynamodb.Table(this, "TestsTable", {
      partitionKey: { name: "testId", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      pointInTimeRecovery: true,
    });

    const userResultsIndexName = "UserResultsIndex";
    const resultsTable = new dynamodb.Table(this, "ResultsTable", {
      partitionKey: { name: "resultId", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      pointInTimeRecovery: true,
    });

    resultsTable.addGlobalSecondaryIndex({
      indexName: userResultsIndexName,
      partitionKey: { name: "userId", type: dynamodb.AttributeType.STRING },
      sortKey: { name: "createdAt", type: dynamodb.AttributeType.STRING },
      projectionType: dynamodb.ProjectionType.ALL,
    });

    const createUserFn = this.createLambda("CreateUserFn", "create-user.ts", {
      USERS_TABLE_NAME: usersTable.tableName,
    });

    const getUserProfileFn = this.createLambda(
      "GetUserProfileFn",
      "get-user-profile.ts",
      {
        USERS_TABLE_NAME: usersTable.tableName,
      },
    );

    const listTestsFn = this.createLambda("ListTestsFn", "list-tests.ts", {
      TESTS_TABLE_NAME: testsTable.tableName,
    });

    const getTestDetailsFn = this.createLambda(
      "GetTestDetailsFn",
      "get-test-details.ts",
      {
        TESTS_TABLE_NAME: testsTable.tableName,
      },
    );

    const submitTestFn = this.createLambda("SubmitTestFn", "submit-test.ts", {
      TESTS_TABLE_NAME: testsTable.tableName,
      RESULTS_TABLE_NAME: resultsTable.tableName,
    });

    const getResultDetailsFn = this.createLambda(
      "GetResultDetailsFn",
      "get-result-details.ts",
      {
        RESULTS_TABLE_NAME: resultsTable.tableName,
      },
    );

    const listUserResultsFn = this.createLambda(
      "ListUserResultsFn",
      "list-user-results.ts",
      {
        RESULTS_TABLE_NAME: resultsTable.tableName,
        RESULTS_TABLE_GSI_NAME: userResultsIndexName,
      },
    );

    usersTable.grantWriteData(createUserFn);
    usersTable.grantReadData(getUserProfileFn);

    testsTable.grantReadData(listTestsFn);
    testsTable.grantReadData(getTestDetailsFn);
    testsTable.grantReadData(submitTestFn);

    resultsTable.grantWriteData(submitTestFn);
    resultsTable.grantReadData(getResultDetailsFn);
    resultsTable.grantReadData(listUserResultsFn);

    const api = new apigateway.RestApi(this, "NimbusApi", {
      restApiName: "NimbusTestingPlatformApi",
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowHeaders: ["*"],
        allowMethods: apigateway.Cors.ALL_METHODS,
      },
    });

    const authorizer = new apigateway.CognitoUserPoolsAuthorizer(
      this,
      "NimbusAuthorizer",
      {
        cognitoUserPools: [userPool],
      },
    );

    const authResource = api.root.addResource("auth");
    authResource
      .addResource("signup")
      .addMethod("POST", new apigateway.LambdaIntegration(createUserFn));

    const usersResource = api.root.addResource("users");
    usersResource
      .addResource("me")
      .addMethod("GET", new apigateway.LambdaIntegration(getUserProfileFn), {
        authorizationType: apigateway.AuthorizationType.COGNITO,
        authorizer,
      });

    const testsResource = api.root.addResource("tests");
    testsResource.addMethod(
      "GET",
      new apigateway.LambdaIntegration(listTestsFn),
      {
        authorizationType: apigateway.AuthorizationType.COGNITO,
        authorizer,
      },
    );

    testsResource
      .addResource("{testId}")
      .addMethod("GET", new apigateway.LambdaIntegration(getTestDetailsFn), {
        authorizationType: apigateway.AuthorizationType.COGNITO,
        authorizer,
      });

    const resultsResource = api.root.addResource("results");
    resultsResource.addMethod(
      "POST",
      new apigateway.LambdaIntegration(submitTestFn),
      {
        authorizationType: apigateway.AuthorizationType.COGNITO,
        authorizer,
      },
    );

    resultsResource
      .addResource("{resultId}")
      .addMethod(
        "GET",
        new apigateway.LambdaIntegration(getResultDetailsFn),
        {
          authorizationType: apigateway.AuthorizationType.COGNITO,
          authorizer,
        },
      );

    resultsResource
      .addResource("user")
      .addResource("{userId}")
      .addMethod(
        "GET",
        new apigateway.LambdaIntegration(listUserResultsFn),
        {
          authorizationType: apigateway.AuthorizationType.COGNITO,
          authorizer,
        },
      );

    new cdk.CfnOutput(this, "RestApiUrl", {
      value: api.url ?? "",
      description: "Base URL for the API Gateway REST API",
    });

    new cdk.CfnOutput(this, "UserPoolId", {
      value: userPool.userPoolId,
    });

    new cdk.CfnOutput(this, "UserPoolClientId", {
      value: userPoolClient.userPoolClientId,
    });

    new cdk.CfnOutput(this, "ResultsTableName", {
      value: resultsTable.tableName,
    });
  }

  private createLambda(
    id: string,
    relativeEntry: string,
    environment: Record<string, string>,
  ): NodejsFunction {
    return new NodejsFunction(this, id, {
      entry: path.join(this.functionsDir, relativeEntry),
      handler: "handler",
      runtime: lambda.Runtime.NODEJS_20_X,
      architecture: lambda.Architecture.ARM_64,
      memorySize: 256,
      timeout: cdk.Duration.seconds(10),
      bundling: {
        minify: true,
        externalModules: ["aws-sdk"],
        target: "node20",
        sourceMap: false,
      },
      environment,
    });
  }
}

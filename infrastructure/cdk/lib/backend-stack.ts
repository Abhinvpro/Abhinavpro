// CDK Stack (TypeScript): Defines Cognito, DynamoDB, Lambda, and API Gateway
// Note: This code is a scaffold. Install aws-cdk-lib and constructs to synth/deploy.
import { Stack, StackProps, Duration, RemovalPolicy } from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as cognito from 'aws-cdk-lib/aws-cognito';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigw from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as path from 'path';

export class BackendStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    // Cognito User Pool
    const userPool = new cognito.UserPool(this, 'UserPool', {
      selfSignUpEnabled: true,
      signInAliases: { email: true },
      standardAttributes: { email: { required: true, mutable: false }, name: { required: true, mutable: true } },
      removalPolicy: RemovalPolicy.DESTROY
    });
    const userPoolClient = new cognito.UserPoolClient(this, 'UserPoolClient', {
      userPool,
      generateSecret: false
    });

    // DynamoDB Tables
    const usersTable = new dynamodb.Table(this, 'UsersTable', {
      partitionKey: { name: 'userId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.DESTROY
    });

    const testsTable = new dynamodb.Table(this, 'TestsTable', {
      partitionKey: { name: 'testId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.DESTROY
    });

    const resultsTable = new dynamodb.Table(this, 'ResultsTable', {
      partitionKey: { name: 'resultId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.DESTROY
    });

    resultsTable.addGlobalSecondaryIndex({
      indexName: 'UserResultsIndex',
      partitionKey: { name: 'userId', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'createdAt', type: dynamodb.AttributeType.STRING },
      projectionType: dynamodb.ProjectionType.ALL
    });

    // Lambda functions
    const nodeRuntime = lambda.Runtime.NODEJS_20_X;
    const lambdaCommonProps = {
      runtime: nodeRuntime,
      memorySize: 256,
      timeout: Duration.seconds(10)
    } as const;

    const listTestsFn = new lambda.Function(this, 'ListTestsFn', {
      ...lambdaCommonProps,
      handler: 'listTests.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '..', '..', '..', 'backend', 'functions')),
      environment: { TESTS_TABLE: testsTable.tableName }
    });
    const getTestDetailsFn = new lambda.Function(this, 'GetTestDetailsFn', {
      ...lambdaCommonProps,
      handler: 'getTestDetails.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '..', '..', '..', 'backend', 'functions')),
      environment: { TESTS_TABLE: testsTable.tableName }
    });
    const submitTestFn = new lambda.Function(this, 'SubmitTestFn', {
      ...lambdaCommonProps,
      handler: 'submitTest.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '..', '..', '..', 'backend', 'functions')),
      environment: { RESULTS_TABLE: resultsTable.tableName, TESTS_TABLE: testsTable.tableName }
    });
    const getResultDetailsFn = new lambda.Function(this, 'GetResultDetailsFn', {
      ...lambdaCommonProps,
      handler: 'getResultDetails.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '..', '..', '..', 'backend', 'functions')),
      environment: { RESULTS_TABLE: resultsTable.tableName }
    });
    const listUserResultsFn = new lambda.Function(this, 'ListUserResultsFn', {
      ...lambdaCommonProps,
      handler: 'listUserResults.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '..', '..', '..', 'backend', 'functions')),
      environment: { RESULTS_TABLE: resultsTable.tableName }
    });
    const getUserProfileFn = new lambda.Function(this, 'GetUserProfileFn', {
      ...lambdaCommonProps,
      handler: 'getUserProfile.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '..', '..', '..', 'backend', 'functions')),
      environment: { USERS_TABLE: usersTable.tableName }
    });

    // Minimal IAM permissions
    testsTable.grantReadData(listTestsFn);
    testsTable.grantReadData(getTestDetailsFn);
    testsTable.grantReadData(submitTestFn);
    resultsTable.grantWriteData(submitTestFn);
    resultsTable.grantReadData(getResultDetailsFn);
    resultsTable.grantReadData(listUserResultsFn);
    usersTable.grantReadData(getUserProfileFn);

    // API Gateway with Cognito authorizer
    const api = new apigw.RestApi(this, 'Api', {
      restApiName: 'TestingPlatformApi',
      defaultCorsPreflightOptions: {
        allowOrigins: apigw.Cors.ALL_ORIGINS,
        allowMethods: apigw.Cors.ALL_METHODS
      }
    });

    const authorizer = new apigw.CognitoUserPoolsAuthorizer(this, 'Authorizer', {
      cognitoUserPools: [userPool]
    });

    // Routes
    const users = api.root.addResource('users');
    users.addResource('me').addMethod('GET', new apigw.LambdaIntegration(getUserProfileFn), {
      authorizer,
      authorizationType: apigw.AuthorizationType.COGNITO
    });

    const tests = api.root.addResource('tests');
    tests.addMethod('GET', new apigw.LambdaIntegration(listTestsFn), { authorizer, authorizationType: apigw.AuthorizationType.COGNITO });
    tests.addResource('{testId}').addMethod('GET', new apigw.LambdaIntegration(getTestDetailsFn), { authorizer, authorizationType: apigw.AuthorizationType.COGNITO });

    const results = api.root.addResource('results');
    results.addMethod('POST', new apigw.LambdaIntegration(submitTestFn), { authorizer, authorizationType: apigw.AuthorizationType.COGNITO });
    results.addResource('{resultId}').addMethod('GET', new apigw.LambdaIntegration(getResultDetailsFn), { authorizer, authorizationType: apigw.AuthorizationType.COGNITO });

    const resultsUser = results.addResource('user');
    resultsUser.addResource('{userId}').addMethod('GET', new apigw.LambdaIntegration(listUserResultsFn), { authorizer, authorizationType: apigw.AuthorizationType.COGNITO });

    // Outputs (optionally add CfnOutputs for ARNs/URLs as needed)
  }
}

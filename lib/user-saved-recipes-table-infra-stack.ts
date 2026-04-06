import * as cdk from 'aws-cdk-lib/core';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

interface UserSavedRecipesTableInfraStackProps extends cdk.StackProps {
    environment: string;
    userSavedRecipesServiceTaskRoleArn: string;
}

export class UserSavedRecipesTableInfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: UserSavedRecipesTableInfraStackProps) {
    super(scope, id, props);

    const { environment, userSavedRecipesServiceTaskRoleArn } = props;

    const userSavedRecipesTable = new dynamodb.TableV2(this, `UserSavedRecipesTable-${environment}`, {
      partitionKey: {
        name: 'userId',
        type: dynamodb.AttributeType.STRING,
      },
      sortKey: {
        name: 'listName',
        type: dynamodb.AttributeType.STRING,
      },
      billing: dynamodb.Billing.onDemand(),
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      tableName: 'UserSavedRecipes',
    });

    const recipesTable = new dynamodb.TableV2(this, `RecipesTable-${environment}`, {
      partitionKey: {
        name: 'id',
        type: dynamodb.AttributeType.STRING,
      },
      billing: dynamodb.Billing.onDemand(),
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      tableName: 'Recipes',
    });

    recipesTable.addGlobalSecondaryIndex({
      indexName: 'urlIndex',
      partitionKey: {
        name: 'url',
        type: dynamodb.AttributeType.STRING,
      }
    });

    const userSavedRecipesServiceTaskRole = iam.Role.fromRoleArn(
      this,
      'UserSavedRecipesServiceTaskRole',
      userSavedRecipesServiceTaskRoleArn,
    );

    userSavedRecipesTable.grantReadWriteData(userSavedRecipesServiceTaskRole);
    recipesTable.grantReadWriteData(userSavedRecipesServiceTaskRole);
  }
}

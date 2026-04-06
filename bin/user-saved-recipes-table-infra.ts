#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { UserSavedRecipesTableInfraStack } from '../lib/user-saved-recipes-table-infra-stack';

const app = new cdk.App();

// Can add more envs in the future, default to dev if not provided
const environment = app.node.tryGetContext('environment') || 'dev';

const userSavedRecipesServiceTaskRoleArn = app.node.getContext('userSavedRecipesServiceTaskRoleArn');

new UserSavedRecipesTableInfraStack(app, 'UserSavedRecipesTableInfraStack', {
  environment,
  userSavedRecipesServiceTaskRoleArn,
});

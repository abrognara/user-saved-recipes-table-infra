# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run build        # Compile TypeScript
npm run watch        # Watch mode compilation
npm test             # Run Jest tests

# CDK commands (require AWS credentials)
npx cdk synth        # Synthesize CloudFormation template
npx cdk deploy       # Deploy stack
npx cdk diff         # Show pending changes
```

### Deploying with context

The stack requires two context values:

```bash
npx cdk deploy \
  -c environment=dev \
  -c userSavedRecipesServiceTaskRoleArn=arn:aws:iam::123456789:role/my-role
```

`environment` defaults to `dev` if not provided.

## Architecture

This is an AWS CDK app (TypeScript) that provisions DynamoDB infrastructure for a user-saved recipes service.

**Single stack** (`lib/user-saved-recipes-table-infra-stack.ts`) creates:

- **`UserSavedRecipes` table** — partition key `userId` (string), sort key `listName` (string), on-demand billing
- **`Recipes` table** — partition key `id` (string), on-demand billing, with a GSI `urlIndex` on `url`
- **IAM grants** — an existing ECS task role (looked up by ARN via context) is granted read/write on both tables

The entrypoint (`bin/user-saved-recipes-table-infra.ts`) reads `environment` and `userSavedRecipesServiceTaskRoleArn` from CDK context and passes them as stack props.

Both tables use `RemovalPolicy.DESTROY`, which means they will be deleted on `cdk destroy`.
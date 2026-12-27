# summary

Log in to a Salesforce org using the OAuth 2.0 client credentials flow.

# description

Use this command in automated environments, such as CI/CD jobs, when you have an app's consumer key and consumer secret. Salesforce CLI has no built-in login for this flow. After you log in, the org works with the --target-org flag of any "sf" command.

Complete these steps in the org before you run this command:

    1. Create an external client app or connected app with OAuth enabled, and give it the "api" scope and the "id" or "openid" scope.
    2. Enable the client credentials flow on the app.
    3. In the app's policies, set the user to run as. Every command you run against the org runs as that user, which is why this command has no --username flag.

Provide the consumer secret in a file with --client-secret-file, or in the SIMPLY_ORG_CLIENT_SECRET environment variable. If you provide both, the file is used. No flag takes the secret itself, because command lines are saved in shell history and CI logs.

The login isn't renewed when its access token expires, unlike with "sf org login jwt", because the secret isn't stored. When commands start failing with INVALID_SESSION_ID, run this command again. How long a token lasts depends on the org's session settings.

If the user is already logged in on this computer, this login replaces the existing one and keeps its aliases.

# examples

- Log in to an org and give it an alias, reading the consumer secret from a file:

  <%= config.bin %> <%= command.id %> --client-id 04580y4051234051 --client-secret-file ./client-secret.txt --instance-url https://mycompany.my.salesforce.com --alias ci-org

- Log in to a sandbox and make it the default org, with the consumer secret in the SIMPLY_ORG_CLIENT_SECRET environment variable:

  <%= config.bin %> <%= command.id %> --client-id 04580y4051234051 --instance-url https://mycompany--dev.sandbox.my.salesforce.com --set-default

- Log in to an org and make it the default Dev Hub:

  <%= config.bin %> <%= command.id %> --client-id 04580y4051234051 --client-secret-file ./client-secret.txt --instance-url https://mycompany.my.salesforce.com --alias ci-dev-hub --set-default-dev-hub

# flags.client-id.summary

Consumer key (also called client ID) of the app.

# flags.client-secret-file.summary

Path to a file containing the app's consumer secret. Required unless the SIMPLY_ORG_CLIENT_SECRET environment variable is set.

# flags.instance-url.summary

My Domain URL of the org, such as https://mycompany.my.salesforce.com.

# flags.instance-url.description

The client credentials flow only works on the org's own domain, so https://login.salesforce.com and https://test.salesforce.com aren't accepted. Neither is a Lightning URL (.lightning.force.com). To find the URL, look up My Domain in Setup.

# flags.alias.summary

Alias for the org.

# flags.set-default.summary

Set the org as the default that all org-related commands run against.

# flags.set-default-dev-hub.summary

Set the org as the default Dev Hub.

# info.success

Successfully authorized %s with org ID %s.

# error.missingSecret

No consumer secret was provided.

# error.missingSecret.actions

- Pass the path of a file containing the secret with --client-secret-file.
- Set the SIMPLY_ORG_CLIENT_SECRET environment variable to the secret.

# error.emptySecretFile

The consumer secret file %s is empty.

# error.notMyDomain

%s can't be used for a client credentials login.

# error.notMyDomain.actions

- Pass the org's My Domain URL, such as https://mycompany.my.salesforce.com.

# error.loginRejected.actions

- Check that the client credentials flow is enabled on the app and that its policies set a user to run as.
- Check the consumer key, the consumer secret, and that --instance-url is the My Domain URL of the org that has the app.

# flags.alm-provider.summary

The issue tracker whose reference format to look for in commit messages, and whose link format to use. Defaults to alm.provider in .sfdevrc.json (or SIMPLY_ALM_PROVIDER), then jira.

# flags.alm-host.summary

Hostname of the issue tracker, e.g. jira.example.com. The ALM provider builds each issue's link from it.

# flags.alm-host.description

Jira links to https://<host>/browse/<KEY>. GitLab Issues links to https://<host>/<project-path>/-/issues/<number>, with the host defaulting to the repository's host (CI_SERVER_HOST) and then gitlab.com. Falls back to alm.host in .sfdevrc.json (or SIMPLY_ALM_HOST). A value with an http:// or https:// scheme, or a context path such as jira.example.com/jira, is used as given. References are shown without links if no host can be resolved.

# flags.alm-project-path.summary

Project (group/project) whose issues GitLab Issues references link to. Defaults to the repository the commits came from: CI_PROJECT_PATH, or each upgraded package's own project for happy-soup. Ignored by Jira.

# flags.alm-project-key.summary

Project key used to search commit messages for issue references. Overrides alm.projectKeys in .sfdevrc.json (or SIMPLY_ALM_PROJECT_KEYS). Only used by prefix-keyed trackers such as Jira.

# flags.alm-base-url.summary

Deprecated: use --alm-host. Full URL that an issue reference is appended to; overrides --alm-host when set.

# warning.almBaseUrlDeprecated

--alm-base-url (SIMPLY_CICD_ALM_BASE_URL) is deprecated and will be removed in a future major release. Set --alm-host (SIMPLY_CICD_ALM_HOST) instead; the ALM provider builds the link URL from it.

# warning.almConfigUnreadable

Could not read the issue tracker from .sfdevrc.json, so %s is used: %s

import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Osconfig Projects Zones Instances Lookup Effective Guest Policy",
					"value": "Osconfig Projects Zones Instances Lookup Effective Guest Policy",
					"action": "Osconfig Projects Zones Instances Lookup Effective Guest Policy",
					"description": "Lookup the effective guest policy that applies to a VM instance. This lookup merges all policies that are assigned to the instance ancestry.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta/{{$parameter[\"instance\"]}}:lookupEffectiveGuestPolicy"
						}
					}
				},
				{
					"name": "Osconfig Projects Patch Deployments Delete",
					"value": "Osconfig Projects Patch Deployments Delete",
					"action": "Osconfig Projects Patch Deployments Delete",
					"description": "Delete an OS Config patch deployment.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1beta/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Osconfig Projects Patch Jobs Get",
					"value": "Osconfig Projects Patch Jobs Get",
					"action": "Osconfig Projects Patch Jobs Get",
					"description": "Get the patch job. This can be used to track the progress of an ongoing patch job or review the details of completed jobs.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Osconfig Projects Patch Deployments Patch",
					"value": "Osconfig Projects Patch Deployments Patch",
					"action": "Osconfig Projects Patch Deployments Patch",
					"description": "Update an OS Config patch deployment.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1beta/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Osconfig Projects Patch Jobs Cancel",
					"value": "Osconfig Projects Patch Jobs Cancel",
					"action": "Osconfig Projects Patch Jobs Cancel",
					"description": "Cancel a patch job. The patch job must be active. Canceled patch jobs cannot be restarted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta/{{$parameter[\"name\"]}}:cancel"
						}
					}
				},
				{
					"name": "Osconfig Projects Patch Deployments Pause",
					"value": "Osconfig Projects Patch Deployments Pause",
					"action": "Osconfig Projects Patch Deployments Pause",
					"description": "Change state of patch deployment to \"PAUSED\". Patch deployment in paused state doesn't generate patch jobs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta/{{$parameter[\"name\"]}}:pause"
						}
					}
				},
				{
					"name": "Osconfig Projects Patch Deployments Resume",
					"value": "Osconfig Projects Patch Deployments Resume",
					"action": "Osconfig Projects Patch Deployments Resume",
					"description": "Change state of patch deployment back to \"ACTIVE\". Patch deployment in active state continues to generate patch jobs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta/{{$parameter[\"name\"]}}:resume"
						}
					}
				},
				{
					"name": "Osconfig Projects Guest Policies List",
					"value": "Osconfig Projects Guest Policies List",
					"action": "Osconfig Projects Guest Policies List",
					"description": "Get a page of OS Config guest policies.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta/{{$parameter[\"parent\"]}}/guestPolicies"
						}
					}
				},
				{
					"name": "Osconfig Projects Guest Policies Create",
					"value": "Osconfig Projects Guest Policies Create",
					"action": "Osconfig Projects Guest Policies Create",
					"description": "Create an OS Config guest policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta/{{$parameter[\"parent\"]}}/guestPolicies"
						}
					}
				},
				{
					"name": "Osconfig Projects Patch Jobs Instance Details List",
					"value": "Osconfig Projects Patch Jobs Instance Details List",
					"action": "Osconfig Projects Patch Jobs Instance Details List",
					"description": "Get a list of instance details for a given patch job.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta/{{$parameter[\"parent\"]}}/instanceDetails"
						}
					}
				},
				{
					"name": "Osconfig Projects Patch Deployments List",
					"value": "Osconfig Projects Patch Deployments List",
					"action": "Osconfig Projects Patch Deployments List",
					"description": "Get a page of OS Config patch deployments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta/{{$parameter[\"parent\"]}}/patchDeployments"
						}
					}
				},
				{
					"name": "Osconfig Projects Patch Deployments Create",
					"value": "Osconfig Projects Patch Deployments Create",
					"action": "Osconfig Projects Patch Deployments Create",
					"description": "Create an OS Config patch deployment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta/{{$parameter[\"parent\"]}}/patchDeployments"
						}
					}
				},
				{
					"name": "Osconfig Projects Patch Jobs List",
					"value": "Osconfig Projects Patch Jobs List",
					"action": "Osconfig Projects Patch Jobs List",
					"description": "Get a list of patch jobs.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta/{{$parameter[\"parent\"]}}/patchJobs"
						}
					}
				},
				{
					"name": "Osconfig Projects Patch Jobs Execute",
					"value": "Osconfig Projects Patch Jobs Execute",
					"action": "Osconfig Projects Patch Jobs Execute",
					"description": "Patch VM instances by creating and running a patch job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta/{{$parameter[\"parent\"]}}/patchJobs:execute"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1beta/{instance}:lookupEffectiveGuestPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Zones Instances Lookup Effective Guest Policy"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Required. The VM instance whose policies are being looked up.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Zones Instances Lookup Effective Guest Policy"
					]
				}
			}
		},
		{
			"displayName": "Os Architecture",
			"name": "osArchitecture",
			"type": "string",
			"default": "",
			"description": "Architecture of OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.",
			"routing": {
				"send": {
					"property": "osArchitecture",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Zones Instances Lookup Effective Guest Policy"
					]
				}
			}
		},
		{
			"displayName": "Os Short Name",
			"name": "osShortName",
			"type": "string",
			"default": "",
			"description": "Short name of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.",
			"routing": {
				"send": {
					"property": "osShortName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Zones Instances Lookup Effective Guest Policy"
					]
				}
			}
		},
		{
			"displayName": "Os Version",
			"name": "osVersion",
			"type": "string",
			"default": "",
			"description": "Version of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that VM instance.",
			"routing": {
				"send": {
					"property": "osVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Zones Instances Lookup Effective Guest Policy"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1beta/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The resource name of the patch deployment in the form `projects/*/patchDeployments/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Name of the patch in the form `projects/*/patchJobs/*`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1beta/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"description": "Optional. Field mask that controls which fields of the patch deployment should be updated.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateMask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Duration",
			"name": "duration",
			"type": "string",
			"default": "",
			"description": "Optional. Duration of the patch. After the duration ends, the patch times out.",
			"routing": {
				"send": {
					"property": "duration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Instance Filter",
			"name": "instanceFilter",
			"type": "json",
			"default": "{\n  \"groupLabels\": [\n    {}\n  ],\n  \"instanceNamePrefixes\": [\n    null\n  ],\n  \"instances\": [\n    null\n  ],\n  \"zones\": [\n    null\n  ]\n}",
			"description": "A filter to target VM instances for patching. The targeted VMs must meet all criteria specified. So if both labels and zones are specified, the patch job targets only VMs with those labels and in those zones.",
			"routing": {
				"send": {
					"property": "instanceFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Last Execute Time",
			"name": "lastExecuteTime",
			"type": "string",
			"default": "",
			"description": "Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
			"routing": {
				"send": {
					"property": "lastExecuteTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "One Time Schedule",
			"name": "oneTimeSchedule",
			"type": "json",
			"default": "{}",
			"description": "Sets the time for a one time patch deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
			"routing": {
				"send": {
					"property": "oneTimeSchedule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Patch Config",
			"name": "patchConfig",
			"type": "json",
			"default": "{\n  \"apt\": {\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePackages\": [\n      null\n    ]\n  },\n  \"goo\": {},\n  \"postStep\": {\n    \"linuxExecStepConfig\": {\n      \"allowedSuccessCodes\": [\n        null\n      ],\n      \"gcsObject\": {}\n    },\n    \"windowsExecStepConfig\": {}\n  },\n  \"preStep\": {},\n  \"windowsUpdate\": {\n    \"classifications\": [\n      null\n    ],\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePatches\": [\n      null\n    ]\n  },\n  \"yum\": {\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePackages\": [\n      null\n    ]\n  },\n  \"zypper\": {\n    \"categories\": [\n      null\n    ],\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePatches\": [\n      null\n    ],\n    \"severities\": [\n      null\n    ]\n  }\n}",
			"description": "Patch configuration specifications. Contains details on how to apply the patch(es) to a VM instance.",
			"routing": {
				"send": {
					"property": "patchConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Recurring Schedule",
			"name": "recurringSchedule",
			"type": "json",
			"default": "{\n  \"monthly\": {\n    \"weekDayOfMonth\": {}\n  },\n  \"timeOfDay\": {},\n  \"timeZone\": {},\n  \"weekly\": {}\n}",
			"description": "Sets the time for recurring patch deployments.",
			"routing": {
				"send": {
					"property": "recurringSchedule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Rollout",
			"name": "rollout",
			"type": "json",
			"default": "{\n  \"disruptionBudget\": {}\n}",
			"description": "Patch rollout configuration specifications. Contains details on the concurrency control when applying patch(es) to all targeted VMs.",
			"routing": {
				"send": {
					"property": "rollout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. Current state of the patch deployment.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "PAUSED",
					"value": "PAUSED"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Patch"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta/{name}:cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Cancel"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Name of the patch in the form `projects/*/patchJobs/*`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta/{name}:pause",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Pause"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The resource name of the patch deployment in the form `projects/*/patchDeployments/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Pause"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta/{name}:resume",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Resume"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The resource name of the patch deployment in the form `projects/*/patchDeployments/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Resume"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta/{parent}/guestPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The resource name of the parent using one of the following forms: `projects/{project_number}`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of guest policies to return.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A pagination token returned from a previous call to `ListGuestPolicies` that indicates where this listing should continue from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta/{parent}/guestPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The resource name of the parent using one of the following forms: `projects/{project_number}`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "Guest Policy ID",
			"name": "guestPolicyId",
			"description": "Required. The logical name of the guest policy in the project with the following restrictions: * Must contain only lowercase letters, numbers, and hyphens. * Must start with a letter. * Must be between 1-63 characters. * Must end with a number or a letter. * Must be unique within the project.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "guestPolicyId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "Assignment",
			"name": "assignment",
			"type": "json",
			"default": "{\n  \"groupLabels\": [\n    {}\n  ],\n  \"instanceNamePrefixes\": [\n    null\n  ],\n  \"instances\": [\n    null\n  ],\n  \"osTypes\": [\n    {}\n  ],\n  \"zones\": [\n    null\n  ]\n}",
			"description": "An assignment represents the group or groups of VM instances that the policy applies to. If an assignment is empty, it applies to all VM instances. Otherwise, the targeted VM instances must meet all the criteria specified. So if both labels and zones are specified, the policy applies to VM instances with those labels and in those zones.",
			"routing": {
				"send": {
					"property": "assignment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. Time this guest policy was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Description of the guest policy. Length of the description is limited to 1024 characters.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "The etag for this guest policy. If this is provided on update, it must match the server's etag.",
			"routing": {
				"send": {
					"property": "etag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Required. Unique name of the resource in this project using one of the following forms: `projects/{project_number}/guestPolicies/{guest_policy_id}`.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "Package Repositories",
			"name": "packageRepositories",
			"type": "json",
			"default": "[\n  {\n    \"apt\": {\n      \"components\": [\n        null\n      ]\n    },\n    \"goo\": {},\n    \"yum\": {\n      \"gpgKeys\": [\n        null\n      ]\n    },\n    \"zypper\": {\n      \"gpgKeys\": [\n        null\n      ]\n    }\n  }\n]",
			"description": "A list of package repositories to configure on the VM instance. This is done before any other configs are applied so they can use these repos. Package repositories are only configured if the corresponding package manager(s) are available.",
			"routing": {
				"send": {
					"property": "packageRepositories",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "Packages",
			"name": "packages",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The software packages to be managed by this policy.",
			"routing": {
				"send": {
					"property": "packages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "Recipes",
			"name": "recipes",
			"type": "json",
			"default": "[\n  {\n    \"artifacts\": [\n      {\n        \"gcs\": {},\n        \"remote\": {}\n      }\n    ],\n    \"installSteps\": [\n      {\n        \"archiveExtraction\": {},\n        \"dpkgInstallation\": {},\n        \"fileCopy\": {},\n        \"fileExec\": {\n          \"allowedExitCodes\": [\n            null\n          ],\n          \"args\": [\n            null\n          ]\n        },\n        \"msiInstallation\": {\n          \"allowedExitCodes\": [\n            null\n          ],\n          \"flags\": [\n            null\n          ]\n        },\n        \"rpmInstallation\": {},\n        \"scriptRun\": {\n          \"allowedExitCodes\": [\n            null\n          ]\n        }\n      }\n    ],\n    \"updateSteps\": [\n      {}\n    ]\n  }\n]",
			"description": "A list of Recipes to install on the VM instance.",
			"routing": {
				"send": {
					"property": "recipes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. Last time this guest policy was updated.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Guest Policies Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta/{parent}/instanceDetails",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Instance Details List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent for the instances are in the form of `projects/*/patchJobs/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Instance Details List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "A filter expression that filters results listed in the response. This field supports filtering results by instance zone, name, state, or `failure_reason`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Instance Details List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of instance details records to return. Default is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Instance Details List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A pagination token returned from a previous call that indicates where this listing should continue from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Instance Details List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta/{parent}/patchDeployments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The resource name of the parent in the form `projects/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of patch deployments to return. Default is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. A pagination token returned from a previous call to ListPatchDeployments that indicates where this listing should continue from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta/{parent}/patchDeployments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The project to apply this patch deployment to in the form `projects/*`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Patch Deployment ID",
			"name": "patchDeploymentId",
			"description": "Required. A name for the patch deployment in the project. When creating a name the following rules apply: * Must contain only lowercase letters, numbers, and hyphens. * Must start with a letter. * Must be between 1-63 characters. * Must end with a number or a letter. * Must be unique within the project.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "patchDeploymentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Duration",
			"name": "duration",
			"type": "string",
			"default": "",
			"description": "Optional. Duration of the patch. After the duration ends, the patch times out.",
			"routing": {
				"send": {
					"property": "duration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Instance Filter",
			"name": "instanceFilter",
			"type": "json",
			"default": "{\n  \"groupLabels\": [\n    {}\n  ],\n  \"instanceNamePrefixes\": [\n    null\n  ],\n  \"instances\": [\n    null\n  ],\n  \"zones\": [\n    null\n  ]\n}",
			"description": "A filter to target VM instances for patching. The targeted VMs must meet all criteria specified. So if both labels and zones are specified, the patch job targets only VMs with those labels and in those zones.",
			"routing": {
				"send": {
					"property": "instanceFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Last Execute Time",
			"name": "lastExecuteTime",
			"type": "string",
			"default": "",
			"description": "Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
			"routing": {
				"send": {
					"property": "lastExecuteTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "One Time Schedule",
			"name": "oneTimeSchedule",
			"type": "json",
			"default": "{}",
			"description": "Sets the time for a one time patch deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
			"routing": {
				"send": {
					"property": "oneTimeSchedule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Patch Config",
			"name": "patchConfig",
			"type": "json",
			"default": "{\n  \"apt\": {\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePackages\": [\n      null\n    ]\n  },\n  \"goo\": {},\n  \"postStep\": {\n    \"linuxExecStepConfig\": {\n      \"allowedSuccessCodes\": [\n        null\n      ],\n      \"gcsObject\": {}\n    },\n    \"windowsExecStepConfig\": {}\n  },\n  \"preStep\": {},\n  \"windowsUpdate\": {\n    \"classifications\": [\n      null\n    ],\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePatches\": [\n      null\n    ]\n  },\n  \"yum\": {\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePackages\": [\n      null\n    ]\n  },\n  \"zypper\": {\n    \"categories\": [\n      null\n    ],\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePatches\": [\n      null\n    ],\n    \"severities\": [\n      null\n    ]\n  }\n}",
			"description": "Patch configuration specifications. Contains details on how to apply the patch(es) to a VM instance.",
			"routing": {
				"send": {
					"property": "patchConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Recurring Schedule",
			"name": "recurringSchedule",
			"type": "json",
			"default": "{\n  \"monthly\": {\n    \"weekDayOfMonth\": {}\n  },\n  \"timeOfDay\": {},\n  \"timeZone\": {},\n  \"weekly\": {}\n}",
			"description": "Sets the time for recurring patch deployments.",
			"routing": {
				"send": {
					"property": "recurringSchedule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Rollout",
			"name": "rollout",
			"type": "json",
			"default": "{\n  \"disruptionBudget\": {}\n}",
			"description": "Patch rollout configuration specifications. Contains details on the concurrency control when applying patch(es) to all targeted VMs.",
			"routing": {
				"send": {
					"property": "rollout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. Current state of the patch deployment.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "PAUSED",
					"value": "PAUSED"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta/{parent}/patchJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. In the form of `projects/*`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "If provided, this field specifies the criteria that must be met by patch jobs to be included in the response. Currently, filtering is only available on the patch_deployment field.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of instance status to return.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A pagination token returned from a previous call that indicates where this listing should continue from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta/{parent}/patchJobs:execute",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Execute"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The project in which to run this patch in the form `projects/*`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Execute"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Description of the patch job. Length of the description is limited to 1024 characters.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Execute"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "Display name for this patch job. This does not have to be unique.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Execute"
					]
				}
			}
		},
		{
			"displayName": "Dry Run",
			"name": "dryRun",
			"type": "boolean",
			"default": true,
			"description": "If this patch is a dry-run only, instances are contacted but will do nothing.",
			"routing": {
				"send": {
					"property": "dryRun",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Execute"
					]
				}
			}
		},
		{
			"displayName": "Duration",
			"name": "duration",
			"type": "string",
			"default": "",
			"description": "Duration of the patch job. After the duration ends, the patch job times out.",
			"routing": {
				"send": {
					"property": "duration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Execute"
					]
				}
			}
		},
		{
			"displayName": "Instance Filter",
			"name": "instanceFilter",
			"type": "json",
			"default": "{\n  \"groupLabels\": [\n    {}\n  ],\n  \"instanceNamePrefixes\": [\n    null\n  ],\n  \"instances\": [\n    null\n  ],\n  \"zones\": [\n    null\n  ]\n}",
			"description": "A filter to target VM instances for patching. The targeted VMs must meet all criteria specified. So if both labels and zones are specified, the patch job targets only VMs with those labels and in those zones.",
			"routing": {
				"send": {
					"property": "instanceFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Execute"
					]
				}
			}
		},
		{
			"displayName": "Patch Config",
			"name": "patchConfig",
			"type": "json",
			"default": "{\n  \"apt\": {\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePackages\": [\n      null\n    ]\n  },\n  \"goo\": {},\n  \"postStep\": {\n    \"linuxExecStepConfig\": {\n      \"allowedSuccessCodes\": [\n        null\n      ],\n      \"gcsObject\": {}\n    },\n    \"windowsExecStepConfig\": {}\n  },\n  \"preStep\": {},\n  \"windowsUpdate\": {\n    \"classifications\": [\n      null\n    ],\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePatches\": [\n      null\n    ]\n  },\n  \"yum\": {\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePackages\": [\n      null\n    ]\n  },\n  \"zypper\": {\n    \"categories\": [\n      null\n    ],\n    \"excludes\": [\n      null\n    ],\n    \"exclusivePatches\": [\n      null\n    ],\n    \"severities\": [\n      null\n    ]\n  }\n}",
			"description": "Patch configuration specifications. Contains details on how to apply the patch(es) to a VM instance.",
			"routing": {
				"send": {
					"property": "patchConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Execute"
					]
				}
			}
		},
		{
			"displayName": "Rollout",
			"name": "rollout",
			"type": "json",
			"default": "{\n  \"disruptionBudget\": {}\n}",
			"description": "Patch rollout configuration specifications. Contains details on the concurrency control when applying patch(es) to all targeted VMs.",
			"routing": {
				"send": {
					"property": "rollout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Osconfig Projects Patch Jobs Execute"
					]
				}
			}
		},
];

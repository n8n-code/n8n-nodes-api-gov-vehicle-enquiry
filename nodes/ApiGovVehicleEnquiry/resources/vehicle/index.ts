import type { INodeProperties } from 'n8n-workflow';

export const vehicleDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Vehicle"
					]
				}
			},
			"options": [
				{
					"name": "Get Vehicle Details By Registration Number",
					"value": "Get Vehicle Details By Registration Number",
					"action": "Get vehicle details by registration number",
					"description": "Returns vehicle details based on registration number",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/vehicles"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/vehicles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Vehicle"
					],
					"operation": [
						"Get Vehicle Details By Registration Number"
					]
				}
			}
		},
		{
			"displayName": "X API Key",
			"name": "x-api-key",
			"required": true,
			"description": "Client Specific API Key",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Vehicle"
					],
					"operation": [
						"Get Vehicle Details By Registration Number"
					]
				}
			}
		},
		{
			"displayName": "X Correlation ID",
			"name": "X-Correlation-Id",
			"description": "Consumer Correlation ID",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Correlation-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Vehicle"
					],
					"operation": [
						"Get Vehicle Details By Registration Number"
					]
				}
			}
		},
		{
			"displayName": "Registration Number",
			"name": "registrationNumber",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "registrationNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Vehicle"
					],
					"operation": [
						"Get Vehicle Details By Registration Number"
					]
				}
			}
		},
];

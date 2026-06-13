import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { vehicleDescription } from './resources/vehicle';

export class ApiGovVehicleEnquiry implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'API Gov Vehicle Enquiry',
                name: 'N8nDevApiGovVehicleEnquiry',
                icon: { light: 'file:./api-gov-vehicle-enquiry.png', dark: 'file:./api-gov-vehicle-enquiry.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'DVLA Vehicle Enquiry API interface specification.',
                defaults: { name: 'API Gov Vehicle Enquiry' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApiGovVehicleEnquiryApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Vehicle",
					"value": "Vehicle",
					"description": ""
				}
			],
			"default": ""
		},
		...vehicleDescription
                ],
        };
}

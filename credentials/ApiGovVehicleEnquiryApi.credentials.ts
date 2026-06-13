import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApiGovVehicleEnquiryApi implements ICredentialType {
        name = 'N8nDevApiGovVehicleEnquiryApi';

        displayName = 'API Gov Vehicle Enquiry API';

        icon: Icon = { light: 'file:../nodes/ApiGovVehicleEnquiry/api-gov-vehicle-enquiry.png', dark: 'file:../nodes/ApiGovVehicleEnquiry/api-gov-vehicle-enquiry.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://driver-vehicle-licensing.api.gov.uk/vehicle-enquiry',
                        required: true,
                        placeholder: 'https://driver-vehicle-licensing.api.gov.uk/vehicle-enquiry',
                        description: 'The base URL of your API Gov Vehicle Enquiry API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}

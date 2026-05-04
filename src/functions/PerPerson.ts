import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";

const persons = [
  {
    "personIdExternal": "100001",
    "personId": "100001",
    "perPersonUuid": "d2a7a98b-6b8d-4c3e-9a4f-6c2f3b7c01a1",

    "personalInfoNav": {
      "results": [
        {
          "firstName": "Anna",
          "lastName": "Jansen",
          "middleName": null,
          "preferredName": "Anna",
          "displayName": "Anna Jansen",
          "gender": "F"
        }
      ]
    },

    "emailNav": {
      "results": [
        {
          "emailAddress": "anna.jansen@contoso.com",
          "emailType": "BUSINESS",
          "isPrimary": true
        }
      ]
    },

    "phoneNav": {
      "results": [
        {
          "phoneType": "10605",
          "countryCode": "+31",
          "areaCode": "20",
          "phoneNumber": "1234567",
          "extension": null,
          "isPrimary": true
        }
      ]
    },

    "employmentNav": {
      "results": [
        {
          "startDate": "2022-01-15",
          "firstDateWorked": "2022-01-15",
          "isContingentWorker": false,

          "jobInfoNav": {
            "results": [
              {
                "jobTitle": "Senior Consultant",
                "emplStatus": "A",
                "position": "CONS-001",
                "countryOfCompany": "NL",

                "companyNav": {
                  "externalCode": "NL01",
                  "name_localized": "Contoso Netherlands",
                  "countryOfRegistrationNav": {
                    "twoCharCountryCode": "NL"
                  }
                },

                "departmentNav": {
                  "externalCode": "IT",
                  "name_localized": "IT"
                },

                "divisionNav": {
                  "externalCode": "CONS",
                  "name_localized": "Consulting"
                },

                "businessUnitNav": {
                  "externalCode": "BU01",
                  "name_localized": "Professional Services"
                },

                "locationNav": {
                  "name": "Amsterdam Office",
                  "addressNavDEFLT": {
                    "address1": "Damrak 1",
                    "city": "Amsterdam",
                    "zipCode": "1012LG",
                    "customString4": "North Holland"
                  }
                }
              }
            ]
          },

          "userNav": {
            "userId": "ajansen",
            "username": "ajansen",
            "manager": {
              "empInfo": {
                "personIdExternal": "100010"
              }
            }
          }
        }
      ]
    },

    "personEmpTerminationInfoNav": {
      "activeEmploymentsCount": "1",
      "latestTerminationDate": null
    }
  },

  {
    "personIdExternal": "100002",
    "personId": "100002",
    "perPersonUuid": "bb72b9c2-42b5-4a79-bc5a-6429dc12af02",

    "personalInfoNav": {
      "results": [
        {
          "firstName": "Mark",
          "lastName": "de Vries",
          "displayName": "Mark de Vries",
          "gender": "M"
        }
      ]
    },

    "emailNav": {
      "results": [
        {
          "emailAddress": "mark.devries@contoso.com",
          "emailType": "BUSINESS",
          "isPrimary": true
        }
      ]
    },

    "employmentNav": {
      "results": [
        {
          "startDate": "2019-05-01",

          "jobInfoNav": {
            "results": [
              {
                "jobTitle": "HR Manager",
                "emplStatus": "A",

                "departmentNav": {
                  "externalCode": "HR",
                  "name_localized": "Human Resources"
                }
              }
            ]
          },

          "userNav": {
            "userId": "mdevries"
          }
        }
      ]
    },

    "personEmpTerminationInfoNav": {
      "activeEmploymentsCount": "1",
      "latestTerminationDate": null
    }
  },

  {
    "personIdExternal": "100003",
    "personId": "100003",
    "perPersonUuid": "1fa1d9ee-e5b4-4db7-8e79-9c12b8e4dc03",

    "personalInfoNav": {
      "results": [
        {
          "firstName": "Sophie",
          "lastName": "Bakker",
          "displayName": "Sophie Bakker",
          "gender": "F"
        }
      ]
    },

    "employmentNav": {
      "results": [
        {
          "startDate": "2020-03-10",

          "jobInfoNav": {
            "results": [
              {
                "jobTitle": "Finance Analyst",
                "emplStatus": "T"
              }
            ]
          }
        }
      ]
    },

    "personEmpTerminationInfoNav": {
      "activeEmploymentsCount": "0",
      "latestTerminationDate": "2024-09-30"
    }
  }
]

export async function PerPerson(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  context.log(`Http function processed request for url "${request.url}"`);

  return {
    jsonBody: {
      "d": {
        "results": persons
      }
    }
  };
};

export async function PerPersonCount(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  context.log(`Http function processed request for url "${request.url}"`);

  return { jsonBody: { "d": persons.length } };
};

app.http('PerPerson', {
  route: 'odata/v2/PerPerson',
  methods: ['GET'],
  authLevel: 'anonymous',
  handler: PerPerson
});

app.http('PerPersonCount', {
  route: 'odata/v2/PerPerson/$count',
  methods: ['GET'],
  authLevel: 'anonymous',
  handler: PerPersonCount
});

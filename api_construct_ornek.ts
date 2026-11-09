// Makaledeki Sekil 4 ve Sekil 5: API Gateway uzerinde SOLID Oncesi ve Sonrasi Karsilastirmasi

// --- ONCE: Tek Stack Icinde Siki Bagimli Yapi (Sekil 4) ---
// Kaynak olusturma, DNS ve yetkilendirme mantigi tek sinifta birlestirilmistir.
/*
const apiGateway = new RestApi(this, 'Api', { restApiName: 'api' });
const authorizer = new CognitoAuthorizer(this, 'appAuth', { cognitoUserPools: [props.userPool] });
new route53.ARecord(this, 'DnsRecord', { recordName: 'todo-api', zone: props.hostedZone, target: apiGateway });
*/

// --- SONRA: SOLID Ilkeleri Uygulanmis ApiConstruct (Sekil 5) ---
export interface IApiAuthConfig {
  configureApiAuth(api: ApiConstruct): any;
}

export interface IApiDnsConfig {
  configureApiDns(api: ApiConstruct): void;
}

export class ApiConstruct {
  private readonly authConfig: IApiAuthConfig;
  private readonly dnsConfig: IApiDnsConfig;

  constructor(authConfig: IApiAuthConfig, dnsConfig: IApiDnsConfig) {
    this.authConfig = authConfig;
    this.dnsConfig = dnsConfig;
    this.configureApiAuth();
    this.configureApiDns();
  }

  private configureApiAuth() {
    return this.authConfig.configureApiAuth(this);
  }

  private configureApiDns() {
    this.dnsConfig.configureApiDns(this);
  }
}

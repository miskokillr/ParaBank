import { setWorldConstructor, IWorld } from '@cucumber/cucumber';
import { Browser, chromium, Page } from 'playwright';


export type BrowserSession = { browser: Browser; page: Page };

export type CustomWorldType = IWorld & {
  session?: BrowserSession;
  loginPage?: any;
  formData?: Record<string, string>;
  beforeReloadAccounts?: Array<{ name: string; balance: string }>;
  afterReloadAccounts?: Array<{ name: string; balance: string }>;
  clickedAccountNumber?: string;
  newlyCreatedAccount?: string;
  generatedUsername?: string;
  generatedPassword?: string;
  fundingStartBalance?: number;
  storedProfile?: Record<string, string>;

};

class CustomWorld implements CustomWorldType {
  session?: BrowserSession;
  attach: IWorld['attach'];
  log: IWorld['log'];
  link: IWorld['link'];
  parameters: Record<string, any>;

  constructor(options: any) {
    this.attach = options.attach;
    this.log = options.log;
    this.link = options.link;
    this.parameters = options.parameters || {};
  }
}

setWorldConstructor(CustomWorld);

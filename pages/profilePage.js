import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    const emailLabel = page.getByText('Email:', { exact: true });
    this.email = emailLabel.locator('xpath=following-sibling::span[1]');
  }
}

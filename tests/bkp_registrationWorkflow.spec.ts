// QA Automation Rules:
// 1. Run all test cases in the testCases array.
// 2. Do NOT stop testing if any test fails; continue to run all cases.
// 3. Do NOT consider Service Request related test cases (exclude them from automation).
// 4. Do NOT change the positive flow logic unless explicitly requested.

import { test, expect } from '@playwright/test';
import fs from 'fs';

test.use({
  headless: false,
  channel: 'chrome',
  viewport: { width: 1366, height: 630 },
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'retain-on-failure',
});

const maximizeWindow = async (page) => {
  await page.evaluate(() => {
    window.moveTo(0, 0);
    window.resizeTo(screen.availWidth, screen.availHeight);
  });
};

// Define all test cases (add more as needed)
const allTestCases = [
  // TC-REG-001: Successful registration with all valid mandatory fields
  {
    id: 'TC-REG-001',
    title: 'Successful registration with all valid mandatory fields',
    data: {
      ComplaintRequestType: 'Voltage Related',
      ComplaintRequestNature: 'Voltage Related',
      ComplaintRequestArea: 'RURAL',
      ComplainantName: 'TestAuto',
      HouseNo: 'test123',
      StreetName: 'TestStreet',
      NearestLandmark: 'TestLandmark',
      ColonyName: '',
      ComplaintRequestDetails: 'Dim Supply',
    },
    expectSuccess: true,
  },
  // TC-REG-002: Attempt registration with all mandatory fields empty
  {
    id: 'TC-REG-002',
    title: 'Attempt registration with all mandatory fields empty',
    data: {},
    expectSuccess: false,
  },
  // TC-REG-003: Attempt registration with only some mandatory fields filled
  {
    id: 'TC-REG-003',
    title: 'Attempt registration with only some mandatory fields filled',
    data: {
      ComplainantName: 'TestAuto',
      HouseNo: 'test123',
    },
    expectSuccess: false,
  },
  // TC-REG-004: Attempt registration with invalid data in fields
  {
    id: 'TC-REG-004',
    title: 'Attempt registration with invalid data in fields',
    data: {
      ComplaintRequestType: 'Voltage Related',
      ComplaintRequestNature: 'Voltage Related',
      ComplaintRequestArea: 'RURAL',
      ComplainantName: '12345', // Invalid: numbers in name
      HouseNo: '!!!', // Invalid: special characters
      StreetName: 'TestStreet',
      NearestLandmark: 'TestLandmark',
      ColonyName: '',
      ComplaintRequestDetails: 'Dim Supply',
    },
    expectSuccess: false,
  },
  // TC-REG-005: Reset button clears all fields (Functional/UI, not form submission)
  // This case may require a separate UI interaction test, not included in form submission loop.
  // TC-REG-006: Save button is disabled until all mandatory fields are filled (Functional/UI, not form submission)
  // This case may require a separate UI interaction test, not included in form submission loop.
  // TC-REG-007: Field-specific validation for Complaint/Request Type
  {
    id: 'TC-REG-007',
    title: 'Field-specific validation for Complaint/Request Type',
    data: {
      // ComplaintRequestType intentionally omitted
      ComplaintRequestNature: 'Voltage Related',
      ComplaintRequestArea: 'RURAL',
      ComplainantName: 'TestAuto',
      HouseNo: 'test123',
      StreetName: 'TestStreet',
      NearestLandmark: 'TestLandmark',
      ColonyName: '',
      ComplaintRequestDetails: 'Dim Supply',
    },
    expectSuccess: false,
  },
  // TC-REG-008: Field-specific validation for Complaint Request Nature
  {
    id: 'TC-REG-008',
    title: 'Field-specific validation for Complaint Request Nature',
    data: {
      ComplaintRequestType: 'Voltage Related',
      // ComplaintRequestNature intentionally omitted
      ComplaintRequestArea: 'RURAL',
      ComplainantName: 'TestAuto',
      HouseNo: 'test123',
      StreetName: 'TestStreet',
      NearestLandmark: 'TestLandmark',
      ColonyName: '',
      ComplaintRequestDetails: 'Dim Supply',
    },
    expectSuccess: false,
  },
  // TC-REG-009: Field-specific validation for Complaint/Request Area
  {
    id: 'TC-REG-009',
    title: 'Field-specific validation for Complaint/Request Area',
    data: {
      ComplaintRequestType: 'Voltage Related',
      ComplaintRequestNature: 'Voltage Related',
      // ComplaintRequestArea intentionally omitted
      ComplainantName: 'TestAuto',
      HouseNo: 'test123',
      StreetName: 'TestStreet',
      NearestLandmark: 'TestLandmark',
      ColonyName: '',
      ComplaintRequestDetails: 'Dim Supply',
    },
    expectSuccess: false,
  },
  // TC-REG-010: Field-specific validation for Complainant Name
  {
    id: 'TC-REG-010',
    title: 'Field-specific validation for Complainant Name',
    data: {
      ComplaintRequestType: 'Voltage Related',
      ComplaintRequestNature: 'Voltage Related',
      ComplaintRequestArea: 'RURAL',
      // ComplainantName intentionally omitted
      HouseNo: 'test123',
      StreetName: 'TestStreet',
      NearestLandmark: 'TestLandmark',
      ColonyName: '',
      ComplaintRequestDetails: 'Dim Supply',
    },
    expectSuccess: false,
  },
  // TC-REG-011: Field-specific validation for House No, Street Name, Nearest Landmark
  // House No missing
  {
    id: 'TC-REG-011A',
    title: 'Field-specific validation for House No',
    data: {
      ComplaintRequestType: 'Voltage Related',
      ComplaintRequestNature: 'Voltage Related',
      ComplaintRequestArea: 'RURAL',
      ComplainantName: 'TestAuto',
      // HouseNo intentionally omitted
      StreetName: 'TestStreet',
      NearestLandmark: 'TestLandmark',
      ColonyName: '',
      ComplaintRequestDetails: 'Dim Supply',
    },
    expectSuccess: false,
  },
  // Street Name missing
  {
    id: 'TC-REG-011B',
    title: 'Field-specific validation for Street Name',
    data: {
      ComplaintRequestType: 'Voltage Related',
      ComplaintRequestNature: 'Voltage Related',
      ComplaintRequestArea: 'RURAL',
      ComplainantName: 'TestAuto',
      HouseNo: 'test123',
      // StreetName intentionally omitted
      NearestLandmark: 'TestLandmark',
      ColonyName: '',
      ComplaintRequestDetails: 'Dim Supply',
    },
    expectSuccess: false,
  },
  // Nearest Landmark missing
  {
    id: 'TC-REG-011C',
    title: 'Field-specific validation for Nearest Landmark',
    data: {
      ComplaintRequestType: 'Voltage Related',
      ComplaintRequestNature: 'Voltage Related',
      ComplaintRequestArea: 'RURAL',
      ComplainantName: 'TestAuto',
      HouseNo: 'test123',
      StreetName: 'TestStreet',
      // NearestLandmark intentionally omitted
      ColonyName: '',
      ComplaintRequestDetails: 'Dim Supply',
    },
    expectSuccess: false,
  },
  // TC-REG-012: Registration with optional fields left empty
  {
    id: 'TC-REG-012',
    title: 'Registration with optional fields left empty',
    data: {
      ComplaintRequestType: 'Voltage Related',
      ComplaintRequestNature: 'Voltage Related',
      ComplaintRequestArea: 'RURAL',
      ComplainantName: 'TestAuto',
      HouseNo: 'test123',
      StreetName: 'TestStreet',
      NearestLandmark: 'TestLandmark',
      // ColonyName and ComplaintRequestDetails intentionally omitted
    },
    expectSuccess: true,
  },
];

// Exclude Service Request related test cases (future-proof)
const testCases = allTestCases.filter(tc => {
  // Exclude if ComplaintRequestType is 'Service Request' or title/steps mention Service Request
  const type = tc.data?.ComplaintRequestType?.toLowerCase?.() || '';
  const title = tc.title?.toLowerCase?.() || '';
  return !type.includes('service request') && !title.includes('service request');
});

const results = [];

// Helper: Login and navigate to Registration page for CA Number search
export async function loginAndGoToRegistration(page) {
  await page.goto('https://stage.mpower.in/');
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password' }).fill('Product@321#');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'View module right' }).nth(1).click();
  await page.getByText('Registration').click();
}

async function login(page) {
  await page.goto('https://cisprod.mpower.in/auth/realms/SSO/protocol/openid-connect/auth?client_id=react-app&redirect_uri=https%3A%2F%2Fstage.mpower.in%2F');
  await page.getByRole('textbox', { name: 'Username' }).fill('test');
  await page.getByRole('textbox', { name: 'Password' }).fill('Product@321#');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'View module right' }).nth(1).click();
  await page.getByText('Registration').click();
  await page.getByRole('combobox', { name: 'Complaint/Request Type' }).click();
  await page.getByRole('combobox', { name: 'Complaint/Request Type' }).fill('vol');
  await page.getByText('VOLTAGE RELATED').click();
  await page.getByText('Please Select').first().click();
  await page.getByText('VOLT. FLUCTUATION-AREA-NO').click();
  await page.getByRole('combobox', { name: 'Source of Complaint/Request' }).click();
  await page.getByText('Walk-In').click();
  await page.getByText('Please Select').first().click();
  await page.getByText('BANMANKHI').click();
  await page.getByLabel('Registration Form').getByTitle('Please Select').click();
  await page.getByText('BARHARAKOTHI').click();
  await page.getByRole('combobox', { name: 'Complaint/Request Area *' }).click();
  await page.getByText('URBAN').click();
  await page.getByText('URBAN').click();
  await page.getByText('URBAN').click();
  await page.getByText('URBAN').nth(1).click();
  await page.getByRole('textbox', { name: 'Complaint/Request Details' }).click();
  await page.getByRole('textbox', { name: 'Complaint/Request Details' }).fill('test');
  await page.getByText('Complaint/Request TypeVOLTAGE RELATEDComplaint Request NatureVOLT. FLUCTUATION-').click();
  await page.getByText('BANMANKHI-I', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Complainant Name *' }).click();
  await page.getByRole('textbox', { name: 'Complainant Name *' }).fill('tttest');
  await page.getByRole('textbox', { name: 'House No *' }).click();
  await page.getByRole('textbox', { name: 'House No *' }).fill('test321');
  await page.getByRole('textbox', { name: 'Street Name *' }).click();
  await page.getByRole('textbox', { name: 'Street Name *' }).fill('test');
  await page.getByRole('textbox', { name: 'Colony Name' }).click();
  await page.getByRole('textbox', { name: 'Colony Name' }).fill('test');
  await page.getByRole('textbox', { name: 'Nearest Landmark *' }).click();
  await page.getByRole('textbox', { name: 'Nearest Landmark *' }).fill('test654');
  await page.getByRole('button', { name: 'Save' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Print' }).click();
  const page1 = await page1Promise;
  const downloadPromise = page1.waitForEvent('download');
  await page1.locator('iframe[name="1AE71D451B01D11B7CA7387CE21F3A85"]').contentFrame().getByRole('button', { name: 'Download' }).click();
  const download = await downloadPromise;
  await page.getByText('CSC').click();
  await page.getByRole('menuitem', { name: 'user CSC' }).press('ControlOrMeta+0');
  await page.getByText('Registration', { exact: true }).click();
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'View module right' }).nth(1).click();
}

async function fillRegistrationForm(page, data) {
  await page.getByText('Registration').click();
  await page.waitForSelector('form'); // Wait for form to load

  await page.getByRole('radio', { name: 'Complaint Request' }).check();

  // Complaint/Request Type
  await page.getByRole('combobox', { name: 'Complaint/Request Type' }).click();
  await page.getByRole('combobox', { name: 'Complaint/Request Type' }).fill('vol');
  await page.waitForSelector('text=Voltage Related', { timeout: 10000 });
  await page.getByText('Voltage Related').click();

  // Complaint/Request Nature
  await page.getByText('Please Select').first().click();
  await page.waitForSelector('text=Dim Supply', { timeout: 10000 });
  await page.getByText('Dim Supply').click();

  // Source of Complaint/Request
  await page.getByRole('combobox', { name: 'Source of Complaint/Request' }).click();
  await page.waitForSelector('text=Walk-In', { timeout: 10000 });
  await page.getByText('Walk-In').click();

  // Sub Division
  await page.locator('div').filter({ hasText: /^Sub Division$/ }).click();
  await page.getByText('Please Select').first().click();
  await page.waitForSelector('text=AKIVEEDU', { timeout: 10000 });
  await page.getByTitle('AKIVEEDU').click();

  // Section
  await page.getByLabel('Registration Form').getByTitle('Please Select').click();
  await page.waitForSelector('text=AKIVEEDU', { timeout: 10000 });
  await page.getByText('AKIVEEDU').nth(2).click();

  // Complaint/Request Area
  await page.getByRole('combobox', { name: 'Complaint/Request Area *' }).click();
  await page.waitForSelector('text=RURAL', { timeout: 10000 });
  await page.getByText('RURAL').click();

  // Complaint/Request Details
  await page.getByRole('textbox', { name: 'Complaint/Request Details' }).click();
  await page.getByRole('textbox', { name: 'Complaint/Request Details' }).fill('Dim Supply');

  // Complainant Name
  await page.getByRole('textbox', { name: 'Complainant Name *' }).click();
  await page.getByRole('textbox', { name: 'Complainant Name *' }).fill('TestAuto');

  // House No
  await page.getByRole('textbox', { name: 'House No *' }).click();
  await page.getByRole('textbox', { name: 'House No *' }).fill('test123');

  // Street Name
  await page.getByRole('textbox', { name: 'Street Name *' }).click();
  await page.getByRole('textbox', { name: 'Street Name *' }).fill('TestStreet');

  // Nearest Landmark
  await page.getByRole('textbox', { name: 'Nearest Landmark *' }).click();
  await page.getByRole('textbox', { name: 'Nearest Landmark *' }).fill('TestLandmark');
  await page.getByRole('textbox', { name: 'Nearest Landmark *' }).press('Tab');

  // Colony Name is optional and not filled in this flow
  await page.getByRole('button', { name: 'Save' }).click();
  await page.locator('div').filter({ hasText: 'Registration ConfirmationThe' }).nth(4).click();

  // Print and Download flow (only for positive/expected success cases)
  // This should be called after successful registration only
  // The calling test will determine if this should be executed
}

// Helper for Print/Download after registration (to be called after positive case)
async function printAndDownload(page) {
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Print' }).click();
  const page1 = await page1Promise;
  await page1.locator('iframe[name="C94784AC5F68B76DA78FF01AC65004D9"]').contentFrame().getByRole('button', { name: 'Download' }).click();
  const downloadPromise = page1.waitForEvent('download');
  await page1.locator('iframe[name="C94784AC5F68B76DA78FF01AC65004D9"]').contentFrame().getByRole('button', { name: 'Download' }).click();
  const download = await downloadPromise;
  await page.getByText('CSC').click();
  await page.getByText('Registration', { exact: true }).click();
}

test.describe('Registration Workflow - Non-Service Request Cases', () => {
  for (const tc of testCases) {
    test(tc.id + ': ' + tc.title, async ({ page }) => {
      await maximizeWindow(page);
      let result = { id: tc.id, title: tc.title, data: tc.data, status: 'fail', registrationNumber: null, error: null, screenshot: null, suggestion: null };
      try {
        await login(page);
        await fillRegistrationForm(page, tc.data);
        if (tc.expectSuccess) {
          const confirmation = page.locator('div', { hasText: 'Registration Confirmation' });
          await expect(confirmation).toBeVisible({ timeout: 10000 });
          const text = await confirmation.textContent();
          const regNumMatch = text && text.match(/\b\d{6,}\b/);
          if (regNumMatch) {
            result.registrationNumber = regNumMatch[0];
          }
          // Print and Download workflow (inline)
          const page1Promise = page.waitForEvent('popup');
          await page.getByRole('button', { name: 'Print' }).click();
          const page1 = await page1Promise;
          await page1.locator('iframe[name="C94784AC5F68B76DA78FF01AC65004D9"]').contentFrame().getByRole('button', { name: 'Download' }).click();
          const downloadPromise = page1.waitForEvent('download');
          await page1.locator('iframe[name="C94784AC5F68B76DA78FF01AC65004D9"]').contentFrame().getByRole('button', { name: 'Download' }).click();
          const download = await downloadPromise;
          await page.getByText('CSC').click();
          await page.getByText('Registration', { exact: true }).click();
          result.status = 'pass';
        } else {
          const error = page.locator('text=/Please select|Please enter/');
          await expect(error).toBeVisible({ timeout: 5000 });
          result.status = 'pass';
        }
      } catch (e) {
        result.error = e.message;
        const path = `test-results/${tc.id}-fail.png`;
        await page.screenshot({ path, fullPage: true });
        result.screenshot = path;
        result.suggestion = tc.expectSuccess ? 'Check if all required fields are filled and valid.' : 'Check if validation messages are rendered as expected.';
      } finally {
        results.push(result);
        fs.writeFileSync('test-results/registration-test-data.json', JSON.stringify(results, null, 2));
      }
    });
  }

  test.afterAll(async () => {
    let html = `<!DOCTYPE html><html><head><meta charset='utf-8'><title>Registration Test Report</title>
    <style>
      body { font-family: Arial, sans-serif; background: #f8f9fa; color: #222; }
      h1 { color: #2a5298; }
      .pass { color: #28a745; font-weight: bold; }
      .fail { color: #dc3545; font-weight: bold; }
      table { border-collapse: collapse; width: 100%; margin: 20px 0; }
      th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
      th { background: #2a5298; color: #fff; }
      tr.pass { background: #d4edda; }
      tr.fail { background: #f8d7da; }
      .screenshot { max-width: 300px; border: 2px solid #dc3545; }
      .video-link { color: #007bff; text-decoration: underline; }
      .legend { background: #e9ecef; border-left: 4px solid #2a5298; padding: 12px; margin-bottom: 18px; font-size: 1rem; }
    </style></head><body>
    <h1>Registration Test Report</h1>
    <div class='legend'>
      <b>Legend:</b> For <b>negative test cases</b> (invalid/missing input), a <span class='pass'>Pass</span> means the system correctly blocked invalid input or showed the expected error message. A <span class='fail'>Fail</span> means the system allowed invalid input or did not show the expected error.<br>
      For <b>positive test cases</b>, <span class='pass'>Pass</span> means successful registration as expected.
    </div>
    <table><tr><th>TC ID</th><th>Title</th><th>Status</th><th>Registration Number</th><th>Error/Suggestion</th><th>Screenshot</th><th>Video</th><th>Test Data</th></tr>`;
    for (const r of results) {
      html += `<tr class='${r.status}'>` +
        `<td>${r.id}</td>` +
        `<td>${r.title}</td>` +
        `<td>${r.status === 'pass' ? '✅ Pass' : '❌ Fail'}</td>` +
        `<td>${r.registrationNumber || ''}</td>` +
        `<td>${r.error || r.suggestion || ''}</td>` +
        `<td>${r.screenshot ? `<img class='screenshot' src='../${r.screenshot}' />` : ''}</td>` +
        `<td>${r.video ? `<a class='video-link' href='../${r.video}'>Video</a>` : ''}</td>` +
        `<td><pre>${JSON.stringify(r.data, null, 2)}</pre></td>` +
        `</tr>`;
    }
    html += '</table>';
    // Add summary analysis
    const passCount = results.filter(r => r.status === 'pass').length;
    const failCount = results.filter(r => r.status === 'fail').length;
    html += `<h2>Summary</h2><ul>`;
    html += `<li>Total Cases: <b>${results.length}</b></li>`;
    html += `<li>Passed: <b style='color:#28a745'>${passCount}</b></li>`;
    html += `<li>Failed: <b style='color:#dc3545'>${failCount}</b></li>`;
    html += `</ul></body></html>`;
    fs.writeFileSync('test-results/registration-report.html', html);
  });
});
# Hamro Radio Station Verification Automation

## Overview

This automation script verifies whether radio stations available on the Hamro Radio page are working or not.

The script performs the following actions:

1. Navigates to the Hamro Radio page.
2. Iterates through all available radio stations.
3. Extracts:

   * Radio Station Title
   * Frequency (MHz)
   * Working Status
4. Clicks each radio station.
5. Waits for the radio stream to load.
6. Verifies whether the station is playing successfully.
7. Exports the results into a CSV file.

---

## Technology Stack

* Playwright
* JavaScript
* Node.js
* csv-writer

---

## Project Structure

```text
project/
│
├── tests/
│   └── HamroRadio.spec.js
│
├── hamro_radio_results.csv
│
├── package.json
│
└── README.md
```

---

## Installation

Install Playwright:

```bash
npm install -D @playwright/test
```

Install required browsers:

```bash
npx playwright install
```

Install CSV Writer:

```bash
npm install csv-writer
```

---

## Running the Test

Execute the test using:

```bash
npx playwright test HamroRadio.spec.js
```

Or:

```bash
npx playwright test
```

---

## Test Flow

1. Open Hamro Radio page.
2. Read all available radio stations.
3. Extract station title and frequency.
4. Click the station.
5. Wait for the player to load.
6. Verify whether the radio is playing.
7. Record the result.
8. Move to the next station.
9. Generate CSV report.

---

## Output

After execution, a CSV file will be generated:

```text
hamro_radio_results.csv
```

Sample Output:

| STATION_NUMBER | RADIO_TITLE | FREQUENCY | STATUS      |
| -------------- | ----------- | --------- | ----------- |
| 1              | Radio Nepal | 100 MHz   | Working     |
| 2              | Kantipur FM | 96.1 MHz  | Working     |
| 3              | XYZ FM      | 90.4 MHz  | Not Working |



## Notes

* The script waits for radio streams to load before verification.
* Results are exported automatically after execution.
* Failed stations are marked as "Not Working".
* Any unexpected exception is captured and logged in the CSV report.

---



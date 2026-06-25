const { test } = require("@playwright/test");
const { createObjectCsvWriter } = require("csv-writer");

test("Verify Hamro Radio Stations", async ({ page }) => {
  test.setTimeout(60 * 60 * 1000); // 1 hour

  const results = [];

  await page.goto("https://hamropatro.alpha.hamrostack.com/en/radio", {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  await page.waitForTimeout(5000);

  const stationCount = await page
    .locator("//*[@id='main']/main/div/div/ul/li")
    .count();

  console.log(`Total Stations Found: ${stationCount}`);

  for (let i = 556; i <= stationCount; i++) {
    try {
      const stationButton = page.locator(
        `//*[@id='main']/main/div/div/ul/li[${i}]/button`,
      );

      // Skip if station doesn't exist
      if (!(await stationButton.isVisible().catch(() => false))) {
        continue;
      }

      const radioTitle =
        (
          await page
            .locator(
              `//*[@id='main']/main/div/div/ul/li[${i}]/button/span[2]/span[1]`,
            )
            .textContent()
        )?.trim() || "N/A";

      const frequency =
        (
          await page
            .locator(
              `//*[@id='main']/main/div/div/ul/li[${i}]/button/span[2]/span[2]`,
            )
            .textContent()
        )?.trim() || "N/A";

      console.log(`Checking Station ${i}: ${radioTitle} | ${frequency}`);

      await stationButton.scrollIntoViewIfNeeded();
      await stationButton.click();

      // Give player time to load
      await page.waitForTimeout(10000);

      let status = "Not Working";

      // Wait up to 30 seconds for Pause icon
      for (let retry = 0; retry < 30; retry++) {
        const pauseVisible = await page
          .locator(".lucide.lucide-pause.h-6.w-6")
          .isVisible()
          .catch(() => false);

        if (pauseVisible) {
          status = "Working";
          break;
        }

        await page.waitForTimeout(1000);
      }

      results.push({
        stationNumber: i,
        radioTitle,
        frequency,
        status,
      });

      console.log(`${i}. ${radioTitle} | ${frequency} | ${status}`);

      // Stop currently playing station
      const pauseButton = page.locator(".lucide.lucide-pause.h-6.w-6");

      if (await pauseButton.isVisible().catch(() => false)) {
        await pauseButton.click().catch(() => {});
        await page.waitForTimeout(2000);
      }

      await page.waitForTimeout(2000);
    } catch (error) {
      console.log(`Error in Station ${i}: ${error.message}`);

      results.push({
        stationNumber: i,
        radioTitle: "N/A",
        frequency: "N/A",
        status: "Error",
      });
    }
  }

  const csvWriter = createObjectCsvWriter({
    path: "hamro_radio_results.csv",
    header: [
      {
        id: "stationNumber",
        title: "STATION_NUMBER",
      },
      {
        id: "radioTitle",
        title: "RADIO_TITLE",
      },
      {
        id: "frequency",
        title: "FREQUENCY",
      },
      {
        id: "status",
        title: "STATUS",
      },
    ],
  });

  await csvWriter.writeRecords(results);

  console.log("CSV file generated successfully.");
});

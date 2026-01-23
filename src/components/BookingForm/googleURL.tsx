export const googleCalendarBaseUrl =
  "https://www.google.com/calendar/render?action=TEMPLATE";

export const googleFormBaseUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSeHcEvMRxASjb2_lPD_0mtFPMg9ccAyo5AsbMAey8Hq85fcNQ/formResponse"; // Replace with your actual form URL and entry ID

export const googleFormEntryId = "entry.1234567890"; // Replace with your actual form entry ID

export const googleFormUrl = `${googleFormBaseUrl}?${googleFormEntryId}=`;

const entry = (
  <div>
    <input type="hidden" name="entry.554490121" value="asdf" />
    <input type="hidden" name="entry.1054477574" value="" />
    <input type="hidden" name="entry.628842537" value="" />
    <input type="hidden" name="entry.2008857735" value="" /> #date
    <input type="hidden" name="entry.2063131526_hour" value="" />
    <input type="hidden" name="entry.2063131526_minute" value="" />
    <input type="hidden" name="entry.319510936_year" value="" />
    <input type="hidden" name="entry.319510936_month" value="" />
    <input type="hidden" name="entry.319510936_day" value="" />
    <input type="hidden" name="dlut" value="1769150137482" />
    <input type="hidden" name="dlut" value="1769152168703" />
  </div>
);

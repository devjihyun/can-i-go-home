import { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Stack,
  Collapse,
} from "@mui/material";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/en"; // Import English locale
import "dayjs/locale/ko"; // Import Korean locale
import { enUS, koKR } from "@mui/x-date-pickers/locales";
import { styled } from "@mui/material/styles";
import {
  toMinutes,
  calculateLeaveTime,
  calculateTotals,
  calculateAveragePerRemainingDays,
} from "./time-utils";
import HelpSection from "./HelpSection";
import { useLocale } from "./locale-context";

const StyledContainer = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  padding: 1rem;
  background-color: ${({ theme }) => theme.palette.background.default};
`;

const StyledPaper = styled(Paper)`
  padding: 1.5rem;
  width: 100%;
  max-width: 600px;
  background-color: ${({ theme }) => theme.palette.background.paper};
`;

const ResultBoard = styled(Paper)`
  margin-top: 2rem;
  padding: 1.5rem;
  background-color: ${({ theme }) => theme.palette.background.paper};
  border-left: 5px solid ${({ theme }) => theme.palette.primary.main};
`;

export default function TimeCheckApp() {
  const { locale, setLocale, messages } = useLocale();

  // Initial default values for inputs
  const defaultStandardWorkingHours = 8;
  const defaultTotalWorkedUntilYesterdayHours = "150";
  const defaultMonthlyTargetHours = 160;
  const defaultStartTime = dayjs().set("hour", 9).set("minute", 0);
  const defaultEndTime = dayjs().set("hour", 17).set("minute", 0);
  const defaultRemainingWorkdays = 10;

  // Inputs
  const [standardWorkingHours, setStandardWorkingHours] = useState<
    number | null
  >(defaultStandardWorkingHours);
  const [totalWorkedUntilYesterdayHours, setTotalWorkedUntilYesterdayHours] =
    useState<string>(defaultTotalWorkedUntilYesterdayHours);
  const [monthlyTargetHours, setMonthlyTargetHours] = useState<number | null>(
    defaultMonthlyTargetHours
  );
  const [startTime, setStartTime] = useState<Dayjs | null>(defaultStartTime);
  const [endTime, setEndTime] = useState<Dayjs | null>(defaultEndTime);
  const [remainingWorkdays, setRemainingWorkdays] = useState<number | null>(
    defaultRemainingWorkdays
  );

  // Results
  const [leaveTimeResult, setLeaveTimeResult] = useState<string | null>(null);
  const [totalsResult, setTotalsResult] = useState<{
    totalWorkedStr: string;
    diffVsTarget: string;
    status: 'under' | 'over' | 'equal';
  } | null>(null);
  const [averagePerRemainingDaysResult, setAveragePerRemainingDaysResult] =
    useState<string | null>(null);

  // Help section state
  const [showHelp, setShowHelp] = useState(false);

  const handleCalculate = () => {
    if (
      standardWorkingHours === null ||
      !totalWorkedUntilYesterdayHours.trim() ||
      monthlyTargetHours === null ||
      startTime === null ||
      endTime === null ||
      remainingWorkdays === null
    ) {
      alert(messages.pleaseFillAllFields);
      return;
    }

    // Convert hours to minutes for calculations
    // Parse total worked input: supports "HH:MM" and decimal hours like "100.5"
    const parseWorkedToMinutes = (v: string): number | null => {
      const s = v.trim();
      if (!s) return null;
      if (s.includes(":")) {
        const [hStr, mStr = "0"] = s.split(":");
        const h = Number(hStr);
        const m = Number(mStr);
        if (Number.isFinite(h) && Number.isFinite(m) && m >= 0 && m < 60) {
          return toMinutes(h, m);
        }
        return null;
      }
      const num = Number(s);
      if (!Number.isFinite(num)) return null;
      // Convert decimal hours to minutes, rounded to nearest minute
      return Math.round(num * 60);
    };

    const workedTimeMinutes = parseWorkedToMinutes(totalWorkedUntilYesterdayHours);
    if (workedTimeMinutes === null) {
      alert("Please enter worked hours as HH:MM or decimal hours (e.g., 100:30 or 100.5)");
      return;
    }
    const targetTimeMinutes = toMinutes(monthlyTargetHours, 0);
    const startTimeMinutes = toMinutes(startTime.hour(), startTime.minute());
    const endTimeMinutes = toMinutes(endTime.hour(), endTime.minute());

    // Calculate Leave Time
    const leaveTime = calculateLeaveTime(
      workedTimeMinutes,
      targetTimeMinutes,
      startTimeMinutes,
      messages
    );
    setLeaveTimeResult(leaveTime);

    // Calculate Totals
    const totals = calculateTotals(
      workedTimeMinutes,
      targetTimeMinutes,
      startTimeMinutes,
      endTimeMinutes,
      messages,
      locale
    );
    setTotalsResult(totals);

    // Calculate Average Per Remaining Days
    const avgPerDay = calculateAveragePerRemainingDays(
      workedTimeMinutes,
      targetTimeMinutes,
      remainingWorkdays,
      messages
    );
    setAveragePerRemainingDaysResult(avgPerDay);
  };

  const toggleLocale = () => {
    setLocale((prevLocale) => (prevLocale === "en" ? "ko" : "en"));
  };

  const pickerLocaleText =
    locale === "en"
      ? enUS.components.MuiLocalizationProvider.defaultProps.localeText
      : koKR.components.MuiLocalizationProvider.defaultProps.localeText;

  return (
    <LocalizationProvider
      dateAdapter={AdapterDayjs}
      adapterLocale={locale}
      localeText={pickerLocaleText}
    >
      <StyledContainer>
        <StyledPaper elevation={3}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={3}
          >
            <Typography variant="h4" color="primary">
              {messages.appTitle}
            </Typography>
            <Button
              variant="outlined"
              color="secondary"
              onClick={toggleLocale}
              size="small"
            >
              {locale === "en" ? "KOR" : "EN"}
            </Button>
          </Stack>
          <Stack spacing={3}>
            <TextField
              label={messages.standardWorkingHours}
              type="number"
              value={standardWorkingHours === null ? "" : standardWorkingHours}
              onChange={(e) =>
                setStandardWorkingHours(parseFloat(e.target.value) || null)
              }
              fullWidth
              variant="outlined"
            />
            <TextField
              label={messages.totalWorkedUntilYesterday}
              placeholder="e.g., 100:30 or 100.5"
              type="text"
              value={totalWorkedUntilYesterdayHours}
              onChange={(e) => setTotalWorkedUntilYesterdayHours(e.target.value)}
              fullWidth
              variant="outlined"
            />
            <TextField
              label={messages.monthlyTargetHours}
              type="number"
              value={monthlyTargetHours === null ? "" : monthlyTargetHours}
              onChange={(e) =>
                setMonthlyTargetHours(parseFloat(e.target.value) || null)
              }
              fullWidth
              variant="outlined"
            />
            <TimePicker
              label={messages.startTimeToday}
              value={startTime}
              onChange={(newValue) => setStartTime(newValue)}
              slotProps={{
                textField: { fullWidth: true, variant: "outlined" },
              }}
            />
            <TimePicker
              label={messages.endTimeToday}
              value={endTime}
              onChange={(newValue) => setEndTime(newValue)}
              slotProps={{
                textField: { fullWidth: true, variant: "outlined" },
              }}
            />
            <TextField
              label={messages.remainingWorkdays}
              type="number"
              value={remainingWorkdays === null ? "" : remainingWorkdays}
              onChange={(e) => {
                const n = parseInt(e.target.value, 10);
                setRemainingWorkdays(Number.isNaN(n) ? null : n);
              }}
              fullWidth
              variant="outlined"
            />
            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleCalculate}
                size="large"
                sx={{ flexGrow: 1 }}
              >
                {messages.calculate}
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => setShowHelp(!showHelp)}
                size="large"
              >
                {showHelp ? messages.hideHelp : messages.showHelp}
              </Button>
            </Stack>
          </Stack>

          <Collapse in={showHelp}>
            <HelpSection />
          </Collapse>

          {(leaveTimeResult !== null ||
            totalsResult !== null ||
            averagePerRemainingDaysResult !== null) && (
            <ResultBoard elevation={2}>
              <Typography variant="h5" color="primary" gutterBottom>
                {messages.calculationResults}
              </Typography>
              <Stack spacing={1}>
                {leaveTimeResult && (
                  <Typography variant="body1">
                    {messages.leaveTime}: {leaveTimeResult}
                  </Typography>
                )}
                {totalsResult && (
                  <>
                    <Typography variant="body1">
                      {messages.totalWorkedIncludingToday}:{" "}
                      {totalsResult.totalWorkedStr}
                    </Typography>
                    <Typography variant="body1">
                      {messages.differenceVsTarget}: {totalsResult.diffVsTarget}
                    </Typography>
                  </>
                )}
                {averagePerRemainingDaysResult && (
                  <Typography variant="body1">
                    {messages.avgDailyHoursNeeded}:{" "}
                    {averagePerRemainingDaysResult}
                  </Typography>
                )}
              </Stack>
            </ResultBoard>
          )}
        </StyledPaper>
      </StyledContainer>
    </LocalizationProvider>
  );
}

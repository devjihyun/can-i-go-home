import React, { useState } from 'react';
import { TextField, Button, Typography, Box, Paper, Stack } from '@mui/material';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import styled from '@emotion/styled';
import {
  toMinutes,
  calculateLeaveTime,
  calculateTotals,
  calculateAveragePerRemainingDays,
} from './time-utils';

const StyledContainer = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  padding: 2rem;
  background-color: ${({ theme }) => theme.palette.background.default};
`;

const StyledPaper = styled(Paper)`
  padding: 2.5rem;
  width: 100%;
  max-width: 600px;
  background-color: ${({ theme }) => theme.palette.background.paper};
`;

const ResultBoard = styled(Paper)`
  margin-top: 2rem;
  padding: 2rem;
  background-color: ${({ theme }) => theme.palette.background.paper};
  border-left: 5px solid ${({ theme }) => theme.palette.primary.main};
`;

export default function TimeCheckApp() {
  // Inputs
  const [standardWorkingHours, setStandardWorkingHours] = useState<number | null>(8);
  const [totalWorkedUntilYesterdayHours, setTotalWorkedUntilYesterdayHours] = useState<number | null>(150); // Renamed for clarity
  const [monthlyTargetHours, setMonthlyTargetHours] = useState<number | null>(160); // Renamed for clarity
  const [startTime, setStartTime] = useState<Dayjs | null>(dayjs().set('hour', 9).set('minute', 0));
  const [endTime, setEndTime] = useState<Dayjs | null>(dayjs().set('hour', 17).set('minute', 0));
  const [remainingWorkdays, setRemainingWorkdays] = useState<number | null>(10);

  // Results
  const [leaveTimeResult, setLeaveTimeResult] = useState<string | null>(null);
  const [totalsResult, setTotalsResult] = useState<{ totalWorkedStr: string; diffVsTarget: string } | null>(null);
  const [averagePerRemainingDaysResult, setAveragePerRemainingDaysResult] = useState<string | null>(null);

  const handleCalculate = () => {
    if (
      standardWorkingHours === null ||
      totalWorkedUntilYesterdayHours === null ||
      monthlyTargetHours === null ||
      startTime === null ||
      endTime === null ||
      remainingWorkdays === null
    ) {
      alert('Please fill in all fields.');
      return;
    }

    // Convert hours to minutes for calculations
    const workedTimeMinutes = toMinutes(totalWorkedUntilYesterdayHours, 0);
    const targetTimeMinutes = toMinutes(monthlyTargetHours, 0);
    const startTimeMinutes = toMinutes(startTime.hour(), startTime.minute());
    const endTimeMinutes = toMinutes(endTime.hour(), endTime.minute());

    // Calculate Leave Time
    const leaveTime = calculateLeaveTime(workedTimeMinutes, targetTimeMinutes, startTimeMinutes);
    setLeaveTimeResult(leaveTime);

    // Calculate Totals
    const totals = calculateTotals(workedTimeMinutes, targetTimeMinutes, startTimeMinutes, endTimeMinutes);
    setTotalsResult(totals);

    // Calculate Average Per Remaining Days
    const avgPerDay = calculateAveragePerRemainingDays(
      workedTimeMinutes,
      targetTimeMinutes,
      remainingWorkdays,
    );
    setAveragePerRemainingDaysResult(avgPerDay);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <StyledContainer>
        <StyledPaper elevation={3}>
          <Typography variant="h4" color="primary" gutterBottom>
            Time Check Application
          </Typography>
          <Stack spacing={3}>
            <TextField
              label="Standard Working Hours (per day)"
              type="number"
              value={standardWorkingHours === null ? '' : standardWorkingHours}
              onChange={(e) => setStandardWorkingHours(parseFloat(e.target.value) || null)}
              fullWidth
              variant="outlined"
            />
            <TextField
              label="Total Worked Hours (until yesterday)"
              type="number"
              value={totalWorkedUntilYesterdayHours === null ? '' : totalWorkedUntilYesterdayHours}
              onChange={(e) => setTotalWorkedUntilYesterdayHours(parseFloat(e.target.value) || null)}
              fullWidth
              variant="outlined"
            />
            <TextField
              label="Monthly Target Hours"
              type="number"
              value={monthlyTargetHours === null ? '' : monthlyTargetHours}
              onChange={(e) => setMonthlyTargetHours(parseFloat(e.target.value) || null)}
              fullWidth
              variant="outlined"
            />
            <TimePicker
              label="Start Time (today)"
              value={startTime}
              onChange={(newValue) => setStartTime(newValue)}
              slotProps={{ textField: { fullWidth: true, variant: 'outlined' } }}
            />
            <TimePicker
              label="End Time (today)"
              value={endTime}
              onChange={(newValue) => setEndTime(newValue)}
              slotProps={{ textField: { fullWidth: true, variant: 'outlined' } }}
            />
            <TextField
              label="Remaining Workdays"
              type="number"
              value={remainingWorkdays === null ? '' : remainingWorkdays}
              onChange={(e) => setRemainingWorkdays(parseInt(e.target.value, 10) || null)}
              fullWidth
              variant="outlined"
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleCalculate}
              size="large"
            >
              Calculate
            </Button>
          </Stack>

          {(leaveTimeResult !== null || totalsResult !== null || averagePerRemainingDaysResult !== null) && (
            <ResultBoard elevation={2}>
              <Typography variant="h5" color="primary" gutterBottom>
                Calculation Results
              </Typography>
              <Stack spacing={1}>
                {leaveTimeResult && (
                  <Typography variant="body1">
                    **Leave Time:** {leaveTimeResult}
                  </Typography>
                )}
                {totalsResult && (
                  <>
                    <Typography variant="body1">
                      **Total Worked (including today):** {totalsResult.totalWorkedStr}
                    </Typography>
                    <Typography variant="body1">
                      **Difference vs. Target:** {totalsResult.diffVsTarget}
                    </Typography>
                  </>
                )}
                {averagePerRemainingDaysResult && (
                  <Typography variant="body1">
                    **Avg. Daily Hours Needed:** {averagePerRemainingDaysResult}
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
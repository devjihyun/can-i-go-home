import {
  createContext,
  useState,
  useContext,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";

type Locale = "en" | "ko";

interface LocaleContextType {
  locale: Locale;
  // Accepts a Locale value or an updater function
  setLocale: Dispatch<SetStateAction<Locale>>;
  messages: Record<string, string>;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

const translations: Record<Locale, Record<string, string>> = {
  en: {
    appTitle: "Time Check Application",
    standardWorkingHours: "Standard Working Hours (per day)",
    totalWorkedUntilYesterday: "Total Worked Hours (until yesterday)",
    monthlyTargetHours: "Monthly Target Hours",
    startTimeToday: "Start Time (today)",
    endTimeToday: "End Time (today)",
    remainingWorkdays: "Remaining Workdays",
    calculate: "Calculate",
    showHelp: "Show Help",
    hideHelp: "Hide Help",
    calculationResults: "Calculation Results",
    leaveTime: "Leave Time",
    totalWorkedIncludingToday: "Total Worked (including today)",
    differenceVsTarget: "Difference vs. Target",
    avgDailyHoursNeeded: "Avg. Daily Hours Needed",
    pleaseFillAllFields: "Please fill in all fields.",
    dobbyIsFree: "Dobby is free!",
    notYet: "아직 멀었어요..",
    completed: "Completed",
    over: "Over",
    needed: "Needed",
    perDay: "per day",
    daysRemaining: "days remaining",
    noRemainingDays: "N/A (No remaining days)",
    howToUseTitle: "How to Use the Time Check App",
    howToUseDescription:
      "This application helps you manage your working hours and track your progress towards your monthly target. Follow the steps below to get started:",
    step1Title: "1. Standard Working Hours (per day)",
    step1Secondary:
      "Enter the number of hours you are expected to work each day (e.g., 8 for an 8-hour workday).",
    step2Title: "2. Total Worked Hours (until yesterday)",
    step2Secondary:
      "Input the total number of hours you have already worked up to the end of yesterday.",
    step3Title: "3. Monthly Target Hours",
    step3Secondary: "Specify your total monthly working hour goal.",
    step4Title: "4. Start Time (today)",
    step4Secondary: "Select the time you started working today.",
    step5Title: "5. End Time (today)",
    step5Secondary:
      "Select the time you expect to finish working today. This is used for 'Totals' calculation.",
    step6Title: "6. Remaining Workdays",
    step6Secondary:
      "Enter the number of working days left in the current month (including today).",
    afterFillingFields:
      'After filling in all the fields, click the "Calculate" button to see your results:',
    resultLeaveTimePrimary: "Leave Time",
    resultLeaveTimeSecondary:
      "Your projected leave time today to meet your monthly target, assuming a 60-minute lunch break. If you've already met your target, it will say 'Dobby is free!'. If it's too late, it will say '아직 멀었어요..'.",
    resultTotalWorkedPrimary: "Total Worked (including today)",
    resultTotalWorkedSecondary:
      "The sum of your worked hours until yesterday and your estimated worked hours today (after a 60-minute lunch).",
    resultDifferencePrimary: "Difference vs. Target",
    resultDifferenceSecondary:
      "Shows if you have 'Completed', are 'Over' by a certain amount, or 'Needed' more hours to reach your monthly target.",
    resultAvgDailyPrimary: "Avg. Daily Hours Needed",
    resultAvgDailySecondary:
      "The average hours you need to work each day for the 'Remaining Workdays' to hit your monthly target.",
  },
  ko: {
    appTitle: "근무 시간 확인 앱",
    standardWorkingHours: "기준 근무 시간 (일일)",
    totalWorkedUntilYesterday: "총 근무 시간 (어제까지)",
    monthlyTargetHours: "월 목표 근무 시간",
    startTimeToday: "시작 시간 (오늘)",
    endTimeToday: "종료 시간 (오늘)",
    remainingWorkdays: "남은 근무일",
    calculate: "계산",
    showHelp: "도움말 보기",
    hideHelp: "도움말 숨기기",
    calculationResults: "계산 결과",
    leaveTime: "퇴근 시간",
    totalWorkedIncludingToday: "총 근무 시간 (오늘 포함)",
    differenceVsTarget: "목표 대비 차이",
    avgDailyHoursNeeded: "일일 평균 필요 시간",
    pleaseFillAllFields: "모든 필드를 채워주세요.",
    dobbyIsFree: "도비는 자유에요!",
    notYet: "아직 멀었어요..",
    completed: "완료",
    over: "초과",
    needed: "부족",
    perDay: "일",
    daysRemaining: "일 남음",
    noRemainingDays: "해당 없음 (남은 근무일 없음)",
    howToUseTitle: "근무 시간 확인 앱 사용법",
    howToUseDescription:
      "이 앱은 근무 시간을 관리하고 월 목표 달성 진행 상황을 추적하는 데 도움을 줍니다. 시작하려면 아래 단계를 따르세요:",
    step1Title: "1. 기준 근무 시간 (일일)",
    step1Secondary:
      "매일 근무해야 하는 시간(예: 8시간 근무일의 경우 8)을 입력하세요.",
    step2Title: "2. 총 근무 시간 (어제까지)",
    step2Secondary: "어제까지 근무한 총 시간을 입력하세요.",
    step3Title: "3. 월 목표 근무 시간",
    step3Secondary: "월별 총 근무 시간 목표를 지정하세요.",
    step4Title: "4. 시작 시간 (오늘)",
    step4Secondary: "오늘 근무를 시작한 시간을 선택하세요.",
    step5Title: "5. 종료 시간 (오늘)",
    step5Secondary:
      "오늘 근무를 마칠 것으로 예상되는 시간을 선택하세요. 이 시간은 '총계' 계산에 사용됩니다.",
    step6Title: "6. 남은 근무일",
    step6Secondary: "이번 달에 남은 근무일 수(오늘 포함)를 입력하세요.",
    afterFillingFields:
      '모든 필드를 채운 후 "계산" 버튼을 클릭하여 결과를 확인하세요:',
    resultLeaveTimePrimary: "퇴근 시간",
    resultLeaveTimeSecondary:
      "60분 점심 시간을 가정했을 때, 월 목표를 달성하기 위한 오늘 예상 퇴근 시간입니다. 이미 목표를 달성했다면 '도비는 자유에요!'라고 표시됩니다. 너무 늦었다면 '아직 멀었어요..'라고 표시됩니다.",
    resultTotalWorkedPrimary: "총 근무 시간 (오늘 포함)",
    resultTotalWorkedSecondary:
      "어제까지 근무한 시간과 오늘 예상 근무 시간(60분 점심 시간 후)의 합계입니다.",
    resultDifferencePrimary: "목표 대비 차이",
    resultDifferenceSecondary:
      "월 목표를 달성했는지('완료'), 특정 시간만큼 '초과'했는지, 또는 더 많은 시간이 '부족'한지 보여줍니다.",
    resultAvgDailyPrimary: "일일 평균 필요 시간",
    resultAvgDailySecondary:
      "월 목표를 달성하기 위해 '남은 근무일' 동안 매일 근무해야 하는 평균 시간입니다.",
  },
};

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocale] = useState<Locale>("en");
  const messages = translations[locale];

  return (
    <LocaleContext.Provider value={{ locale, setLocale, messages }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
};

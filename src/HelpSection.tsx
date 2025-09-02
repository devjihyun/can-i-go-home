import { Typography, List, ListItem, ListItemText, Paper } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useLocale } from "./locale-context";

const StyledHelpPaper = styled(Paper)`
  padding: 1.5rem;
  margin-top: 1.5rem;
  background-color: ${({ theme }) => theme.palette.background.paper};
  border-left: 5px solid ${({ theme }) => theme.palette.secondary.main};
`;

export default function HelpSection() {
  const { messages } = useLocale();

  return (
    <StyledHelpPaper elevation={2}>
      <Typography variant="h6" color="secondary" gutterBottom>
        {messages.howToUseTitle}
      </Typography>
      <Typography variant="body2" paragraph>
        {messages.howToUseDescription}
      </Typography>
      <List dense>
        <ListItem>
          <ListItemText
            primary={messages.step1Title}
            secondary={messages.step1Secondary}
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary={messages.step2Title}
            secondary={messages.step2Secondary}
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary={messages.step3Title}
            secondary={messages.step3Secondary}
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary={messages.step4Title}
            secondary={messages.step4Secondary}
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary={messages.step5Title}
            secondary={messages.step5Secondary}
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary={messages.step6Title}
            secondary={messages.step6Secondary}
          />
        </ListItem>
      </List>
      <Typography variant="body2" paragraph>
        {messages.afterFillingFields}
      </Typography>
      <List dense>
        <ListItem>
          <ListItemText
            primary={messages.resultLeaveTimePrimary}
            secondary={messages.resultLeaveTimeSecondary}
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary={messages.resultTotalWorkedPrimary}
            secondary={messages.resultTotalWorkedSecondary}
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary={messages.resultDifferencePrimary}
            secondary={messages.resultDifferenceSecondary}
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary={messages.resultAvgDailyPrimary}
            secondary={messages.resultAvgDailySecondary}
          />
        </ListItem>
      </List>
    </StyledHelpPaper>
  );
}

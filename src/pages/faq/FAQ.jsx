import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Stack from "@mui/material/Stack";
import Header from "../../components/Header";

export default function FAQ() {
  const faqList = [
    {
      question: "How can I change my account password?",
      answer:
        "You can change your password by navigating to 'Account Settings' > 'Security' and entering your new credentials.",
    },
    {
      question: "How do I add a new user with Admin privileges?",
      answer:
        "Go to the 'User Management' section, click 'Add User', fill in the details, and select 'Admin' from the role dropdown menu.",
    },
    {
      question: "Can I export the report data to Excel or PDF?",
      answer:
        "Yes, most data tables have an 'Export' button located at the top-right corner. You can choose between CSV, Excel, or PDF formats.",
    },
    {
      question: "Why isn't the dashboard data updating in real-time?",
      answer:
        "The dashboard refreshes automatically every 15 minutes to optimize performance. You can force a refresh by clicking the 'Reload Data' button.",
    },
    {
      question: "How do I enable Dark Mode?",
      answer:
        "You can toggle between Light and Dark themes by clicking the sun/moon icon located in the top navigation bar.",
    },
    {
      question: "How can I disable email notifications?",
      answer:
        "Navigate to 'Settings' > 'Notifications' and uncheck the 'Email Alerts' box to stop receiving daily summaries.",
    },
    {
      question: "What should I do if I encounter a technical error?",
      answer:
        "Try clearing your browser cache and refreshing the page. If the issue persists, please submit a ticket via the 'Support' tab.",
    },
    {
      question: "Where can I find my previous billing invoices?",
      answer:
        "All payment history and downloadable PDF invoices are available under the 'Billing & Subscription' section.",
    },
    {
      question: "Is it possible to recover deleted data?",
      answer:
        "Deleted items are moved to the 'Recycle Bin' for 30 days. You can restore them from there; otherwise, they are permanently removed.",
    },
    {
      question: "How can I contact live support?",
      answer:
        "You can use the chat widget at the bottom right of the screen to talk to an agent, or email us at support@example.com.",
    },
  ];

  return (
    <Stack gap={2} direction={"column"}>
      <Header title="FAQ" subTitle="Frequently Asked Questions" />
      {faqList.map((item, index) => (
        <Accordion key={index} defaultExpanded={index === 0}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`panel${index + 1}-content`}
            id={`panel${index + 1}-header`}
          >
            <Typography component="span" sx={{ fontWeight: "bold" }}>
              {item.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography color="text.secondary">{item.answer}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Stack>
  );
}

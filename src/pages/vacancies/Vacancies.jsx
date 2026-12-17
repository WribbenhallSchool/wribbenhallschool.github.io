import Container from "@mui/material/Container";
import Iframe from "react-iframe";

import Box from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import DocumentsModal from "./modals/DocumentsModal";
import { useState } from "react";

const Vacancies = () => {
  const [targetModalOpen, setTargetModalOpen] = useState(false);

  const vacanicesFolderId = "1pNklzWK6l9BUkdkfu_bieVIO9ZP8pwcg";

  return (
    <main>
      <Container>
        <Box sx={{ mt: 4 }} />
        <Typography variant="h4">Vacancies</Typography>

        <Grid container spacing={2} sx={{ mt: 4 }}>
          <Grid item sm={12} md={8}>
            <Card sx={{ minWidth: 275 }}>
              <CardContent>
                <Typography variant="h5" component="div" gutterBottom>
                  Personal Assistant to the Head Teacher
                </Typography>

                <Typography variant="body1" sx={{ mb: 2 }}>
                  We are looking for an organised, discreet and reliable
                  Personal Assistant to support the Head Teacher for around 10
                  hours a week, term time only. You will manage correspondence
                  and email, keep learner and personnel files in order, take
                  minutes, make bookings and help with day-to-day paperwork. The
                  post is fixed term from February 2027 to 9 July 2027, with the
                  possibility of extension by mutual agreement. It will suit
                  someone who is careful with confidential information and
                  enjoys working closely with one person in a small team.
                </Typography>

                <Typography variant="body1" sx={{ mb: 2 }}>
                  To apply, please send us a completed application form and a
                  hand written covering letter explaining why you are interested
                  in the post and how you meet the person specification. Please
                  email these to ewells@wribbenhallschool.co.uk by Friday 9th
                  January. We are unable to accept CVs on their own, so
                  applications without a completed form will not be considered.
                  We also invite you to complete our equality and diversity
                  monitoring form and return it separately; it is optional and
                  is not used to assess your application. For an informal
                  conversation about the role, to arrange a visit prior to your
                  application, or any other questions, please contact the school
                  on 01299 405383 (the answerphone will be monitored over the
                  holiday).
                </Typography>

                <Typography variant="h6" component="h2" gutterBottom>
                  Reasonable adjustments
                </Typography>

                <Typography variant="body1" sx={{ mb: 1.5 }}>
                  We welcome applications from everyone. If you need any
                  adjustments or support to complete your application or to
                  attend an interview or assessment, please tell us and we will
                  do our best to help. You can contact us at the email address
                  above or on 01299 405383, and anything you share will be
                  treated in confidence.
                </Typography>
              </CardContent>
              <Card sx={{ minWidth: 275, maxHeight: 275 }}>
                <CardContent>
                  <Iframe
                    url={`https://drive.google.com/embeddedfolderview?id=${vacanicesFolderId}#list`}
                  />
                </CardContent>
              </Card>
            </Card>
          </Grid>
        </Grid>
      </Container>

      <DocumentsModal isOpen={targetModalOpen} setOpen={setTargetModalOpen} />
    </main>
  );
};

export default Vacancies;
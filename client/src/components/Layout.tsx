import { useState } from 'react';
import { AppBar, Toolbar, Typography, Tabs, Tab, Box, Container } from '@mui/material';
import { CalendarMonth, Assignment, Group } from '@mui/icons-material';
import CalendarView from './calendar/CalendarView';
import ChoreList from './chores/ChoreList';
import MemberList from './members/MemberList';

export default function Layout() {
  const [tab, setTab] = useState(0);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ mr: 4 }}>Office Chores</Typography>
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            textColor="inherit"
            indicatorColor="secondary"
          >
            <Tab icon={<CalendarMonth />} label="Calendar" iconPosition="start" />
            <Tab icon={<Assignment />} label="Chores" iconPosition="start" />
            <Tab icon={<Group />} label="Team" iconPosition="start" />
          </Tabs>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ flex: 1, py: 1 }}>
        {tab === 0 && <CalendarView />}
        {tab === 1 && <ChoreList />}
        {tab === 2 && <MemberList />}
      </Container>
    </Box>
  );
}

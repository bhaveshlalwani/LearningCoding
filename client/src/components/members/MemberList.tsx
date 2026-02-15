import { useState } from 'react';
import {
  Box, Typography, Button, List, ListItem, ListItemAvatar,
  Avatar, ListItemText, IconButton, Paper,
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { useMembers, useCreateMember, useUpdateMember, useDeleteMember } from '../../hooks/useMembers';
import { Member } from '../../types';
import MemberForm from './MemberForm';

export default function MemberList() {
  const { data: members = [], isLoading } = useMembers();
  const createMember = useCreateMember();
  const updateMember = useUpdateMember();
  const deleteMember = useDeleteMember();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);

  const handleSubmit = (data: { name: string; color: string }) => {
    if (editing) {
      updateMember.mutate({ id: editing.id, data });
    } else {
      createMember.mutate(data);
    }
    setEditing(null);
  };

  if (isLoading) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h5">Team Members</Typography>
        <Button startIcon={<Add />} variant="contained" onClick={() => { setEditing(null); setFormOpen(true); }}>
          Add Member
        </Button>
      </Box>

      {members.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography color="text.secondary">No team members yet. Add one to get started.</Typography>
        </Paper>
      ) : (
        <Paper>
          <List>
            {members.map(member => (
              <ListItem
                key={member.id}
                secondaryAction={
                  <Box>
                    <IconButton onClick={() => { setEditing(member); setFormOpen(true); }}>
                      <Edit />
                    </IconButton>
                    <IconButton onClick={() => deleteMember.mutate(member.id)}>
                      <Delete />
                    </IconButton>
                  </Box>
                }
              >
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: member.color }}>
                    {member.name.charAt(0).toUpperCase()}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary={member.name} />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}

      <MemberForm
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditing(null); }}
        onSubmit={handleSubmit}
        member={editing}
      />
    </Box>
  );
}

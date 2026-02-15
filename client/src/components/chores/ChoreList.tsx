import { useState } from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import { Add } from '@mui/icons-material';
import { useChores, useCreateChore, useUpdateChore, useDeleteChore } from '../../hooks/useChores';
import { useMembers } from '../../hooks/useMembers';
import { Chore, CreateChoreBody } from '../../types';
import ChoreForm from './ChoreForm';
import ChoreCard from './ChoreCard';

export default function ChoreList() {
  const { data: chores = [], isLoading } = useChores();
  const { data: members = [] } = useMembers();
  const createChore = useCreateChore();
  const updateChore = useUpdateChore();
  const deleteChore = useDeleteChore();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Chore | null>(null);

  const handleSubmit = (data: CreateChoreBody) => {
    if (editing) {
      updateChore.mutate({ id: editing.id, data });
    } else {
      createChore.mutate(data);
    }
    setEditing(null);
  };

  if (isLoading) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto', mt: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h5">Chores</Typography>
        <Button
          startIcon={<Add />}
          variant="contained"
          onClick={() => { setEditing(null); setFormOpen(true); }}
          disabled={members.length === 0}
        >
          Add Chore
        </Button>
      </Box>

      {members.length === 0 && (
        <Paper sx={{ p: 3, textAlign: 'center', mb: 2 }}>
          <Typography color="text.secondary">Add team members first before creating chores.</Typography>
        </Paper>
      )}

      {chores.length === 0 && members.length > 0 ? (
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography color="text.secondary">No chores yet. Add one to get started.</Typography>
        </Paper>
      ) : (
        chores.map(chore => (
          <ChoreCard
            key={chore.id}
            chore={chore}
            members={members}
            onEdit={() => { setEditing(chore); setFormOpen(true); }}
            onDelete={() => deleteChore.mutate(chore.id)}
          />
        ))
      )}

      <ChoreForm
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditing(null); }}
        onSubmit={handleSubmit}
        chore={editing}
        members={members}
      />
    </Box>
  );
}

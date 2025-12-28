import {
  Container,
  Grid,
  Button,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  Box,
  List,
  ListItem,
  IconButton,
  ListItemAvatar,
  Avatar,
  ListItemText,
  
} from "@mui/material";
import FolderIcon from "@mui/icons-material/Folder";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";
import DoneIcon from '@mui/icons-material/Done';
import AssignmentIcon from '@mui/icons-material/Assignment';
function TodoPage() {
  const [todoInput, setTodoInput] = useState({
    text: "",
    status: false,
    dateCreated: "",
  });
  const [todoList, setTodoList] = useState([]);

  const taskInputChange = (e) => {
    setTodoInput({
      ...todoInput,
      text: e.target.value,
    });
  };
  const taskAddButtonClick = () => {
    let now = new Date();
    setTodoList([
      ...todoList,
      {
        ...todoInput,
        dateCreated: now.toString(),
      },
    ]);

    setTodoInput({
      text: "",
      status: false,
      dateCreated: "",
    });
  };
  const taskDeleteButtonClick = (index) => {
    let newTodoList = todoList.filter((todo) => todo.text !== index.text)
    setTodoList(newTodoList);
  }
  const taskDoneButtonClick = (index) => {
    let newTodoList = todoList.map((todo) => {
      if (todo.text === index.text) {
        return {
          ...todo,
          status: true,
        };
      }else{
        return todo;
      }
 
    });
    setTodoList(newTodoList);
  }
  return (
    <>
      <Container sx={{ my: 4 }}>
        <Grid container spacing={2}>
          <Grid size={8}>
            <FormControl fullWidth sx={{ m: 1 }}>
              <InputLabel htmlFor="outlined-adornment-amount">
                Add Task Todo
              </InputLabel>
              <OutlinedInput
                id="outlined-adornment-amount"
                startAdornment={
                  <InputAdornment position="start">$</InputAdornment>
                }
                label="Add Task Todo"
                value={todoInput.text}
                onChange={taskInputChange}
              />
            </FormControl>
          </Grid>
          <Grid size={4}>
            <Box>
              <Button
                variant="contained"
                sx={{ m: 1.2, p: 1.3 }}
                onClick={taskAddButtonClick}
              >
                Add Task
              </Button>
            </Box>
          </Grid>

          <Grid size={6}>
            <List>
              {
                todoList.map((todo,index)=>{
                  return <ListItem sx={{bgcolor:todo.status ? 'text.disabled' : 'success.main', my:2}}
                  secondaryAction={
                    <>
                    <IconButton edge="end" aria-label="delete" onClick={()=>taskDoneButtonClick(todo)}>
                      <DoneIcon />
                    </IconButton>
                    <IconButton edge="end" aria-label="delete" onClick={()=>taskDeleteButtonClick(todo)}>
                      <DeleteIcon />
                    </IconButton>
                    </>
                  }
                  >
                  <ListItemAvatar>
                    <Avatar>
                      <AssignmentIcon />
                    </Avatar>
                    </ListItemAvatar>
                  <ListItemText
                    primary={
                      todo.status ? `[Done] ${todo.text}` : todo.text
                    }
                    secondary={todo.dateCreated}
                  />

                  </ListItem>
                })
              }
            
            </List>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default TodoPage;

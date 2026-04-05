import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { List, ListItem, ListItemText, Typography, CircularProgress, Box, Divider } from '@mui/material';
import { fetchModel } from '../../lib/fetchModelData';

// ĐỔI DÒNG NÀY THÀNH LINK BACKEND TRÊN CODESANDBOX CỦA BẠN
// Ví dụ: const BACKEND_URL = "https://abc1234.csb.app";
const BACKEND_URL = "https://49nygl-8080.csb.app";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchModel(`${BACKEND_URL}/user/list`)
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Lỗi khi tải danh sách người dùng:", err);
        setError("Không thể tải danh sách người dùng. Hãy kiểm tra lại link Backend.");
        setLoading(false);
      });
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}><CircularProgress /></Box>;
  if (error) return <Typography color="error" sx={{ p: 2 }}>{error}</Typography>;

  return (
    <div>
      <Typography variant="h6" sx={{ padding: '16px', fontWeight: 'bold' }}>Danh sách người dùng</Typography>
      <Divider />
      <List component="nav">
        {users.map((user) => (
          <React.Fragment key={user._id}>
            <ListItem button component={Link} to={`/users/${user._id}`}>
              <ListItemText primary={`${user.first_name} ${user.last_name}`} />
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;
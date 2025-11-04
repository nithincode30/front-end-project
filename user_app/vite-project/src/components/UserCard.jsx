import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

const UserCard = ({ user }) => {
  return (
    <Card
      sx={{
        backgroundColor: "#195fc7ff",
        borderRadius: 3,
        boxShadow: 3,
        transition: "0.3s",
        "&:hover": { transform: "scale(1.03)" },
      }}
    >
      <CardContent>
        <Typography variant="h6">{user.name}</Typography>
        <Typography color="textSecondary">{user.email}</Typography>
        <Typography variant="body2">{user.phone}</Typography>
        <Typography variant="body2">
          {user.address.city}, {user.address.street}
        </Typography>
        <Typography variant="caption" color="textSecondary">
          Company: {user.company.name}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default UserCard;

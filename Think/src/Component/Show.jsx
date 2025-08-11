import React from 'react';

export const Show = ({ data }) => {
  return (
    <div>
      <table border="1"  >
        <thead>
          <tr>
            <th>Name</th>
            <th>Username</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{data.name}</td>
            <td>{data.username}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

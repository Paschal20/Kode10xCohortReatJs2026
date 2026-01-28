 export const UserInfo = ({ name, email, password }) => {
  return (
    <div>
      <h2>{name}</h2>
      <div>{email}</div>
      <div>{password}</div>
    </div>
  );
};



// Combining Rest & Spread [00:05:54]
export const UserCardWithID = ({ id, ...rest }) => {
  return (
    <div>
      <h3>User ID: {id}</h3>
      <UserInfo {...rest} /> {/* Forwards everything except ID */}
    </div>
  );
};

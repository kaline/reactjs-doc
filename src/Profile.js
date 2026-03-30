
const user = {
    name: 'Hedy Lammarr',
    imageUrl:'https://i.imgur.com/yXOvdOSs.jpg',
    imageSize: 90,
}

function Profile() {
  return (
    <>
      {" "}
      <h1>{user.name}</h1>
      <img className="avatar" src={user.imageUrl}></img>
    </>
  );
}

export default Profile;

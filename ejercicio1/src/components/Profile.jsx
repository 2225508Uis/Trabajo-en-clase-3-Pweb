function Profile() {

  const user = {
    name: "Squid Costume Rick",
    imageUrl: "https://rickandmortyapi.com/api/character/avatar/707.jpeg",
    imageSize: 90
  }

  return (

    <>
      <h1>{user.name}</h1>
      <img
        ClassName="avatar"
        src = {user.imageUrl}
        alt={'foto de: ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize
        }}
      />
      <br/>
    </>

  )


}

export default Profile;

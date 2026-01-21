function Header() {
  return (
    <>
     <header><div>Logo</div>
     <nav>
        <ul><li>Home</li></ul>
     <ul><li>About</li></ul>
     <ul><li>Contact</li></ul>
     </nav>
     </header>
    </>
  );
}
function Header1() {
  return (
    <>
     <h1>Header1</h1>
    </>
  );
}
function Header2(){
  return (
    <>
     <h1>Header</h1>
    </>
  );
}

function HeaderALL(){
    return(
        <>
        <Header />
        <Header1 />
        <Header2 />
        </>
    )
}
export default Header;
export { Header1, Header2 };

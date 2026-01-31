import "./Header.css";

const Header = () => {
    return (
    <div className="container-header"> 
        <img src="./Logo.png" alt="Logo" className="logo-png ml-2.5"/> 
        <p className="btn-premium hover:opacity-70 mr-2.5">Premium</p>
    </div>
    ); 
        // Quando a imagem estiver na pasta "Public", a imagem não precisa ser importada
};

export default Header;
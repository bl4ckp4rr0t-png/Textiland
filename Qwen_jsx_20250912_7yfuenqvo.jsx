import React, { useState, useEffect } from 'react';

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('home'); // home, login, register, products, cart, checkout
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Camisa de Algodón Premium",
      price: 899,
      image: "https://placehold.co/300x400/ff6b6b/ffffff?text=Camisa+Premium",
      category: "Camisas",
      seller: "Textiland Store 1",
      description: "Camisa de algodón 100% con tejido premium para máxima comodidad"
    },
    {
      id: 2,
      name: "Pantalón Jean Slim Fit",
      price: 1299,
      image: "https://placehold.co/300x400/4ecdc4/ffffff?text=Jean+Slim",
      category: "Pantalones",
      seller: "Textiland Store 2",
      description: "Pantalón jean con corte slim fit y elasticidad ideal"
    },
    {
      id: 3,
      name: "Sudadera con Capucha",
      price: 799,
      image: "https://placehold.co/300x400/45b7d1/ffffff?text=Sudadera+Capucha",
      category: "Sudaderas",
      seller: "Textiland Store 3",
      description: "Sudadera cálida con capucha y bolsillo frontal"
    },
    {
      id: 4,
      name: "Vestido de Verano",
      price: 1199,
      image: "https://placehold.co/300x400/f9ca24/ffffff?text=Vestido+Verano",
      category: "Vestidos",
      seller: "Textiland Store 4",
      description: "Vestido ligero ideal para días calurosos con estampado floral"
    },
    {
      id: 5,
      name: "Zapatillas Deportivas",
      price: 1599,
      image: "https://placehold.co/300x400/6c5ce7/ffffff?text=Zapatillas",
      category: "Calzado",
      seller: "Textiland Store 5",
      description: "Zapatillas cómodas para el día a día con suela antideslizante"
    },
    {
      id: 6,
      name: "Chaqueta Cortaviento",
      price: 1499,
      image: "https://placehold.co/300x400/a29bfe/ffffff?text=Chaqueta",
      category: "Chaquetas",
      seller: "Textiland Store 6",
      description: "Chaqueta ligera impermeable perfecta para cualquier clima"
    }
  ]);
  
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [registerType, setRegisterType] = useState('buyer'); // buyer or seller

  const categories = ['Todos', 'Camisas', 'Pantalones', 'Sudaderas', 'Vestidos', 'Calzado', 'Chaquetas'];

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    // Simulate payment process
    alert(`¡Gracias por tu compra! Se ha procesado un pago de $${getTotalPrice()}.\n\nTextiland cobrará una comisión del 10% (${(getTotalPrice() * 0.1).toFixed(2)}) al vendedor.`);
    setCart([]);
    setView('home');
  };

  const handleLogin = (email, password, userType) => {
    setCurrentUser({ email, type: userType });
    setView('home');
    setShowLogin(false);
  };

  const handleRegister = (name, email, password, userType) => {
    setCurrentUser({ name, email, type: userType });
    setView('home');
    setShowRegister(false);
    setRegisterType('buyer');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('home');
  };

  const filteredByCategory = () => {
    if (selectedCategory === 'Todos') {
      return products;
    }
    return products.filter(product => product.category === selectedCategory);
  };

  useEffect(() => {
    setFilteredProducts(filteredByCategory());
  }, [selectedCategory]);

  const LoginModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Iniciar Sesión</h2>
        <input 
          type="email" 
          placeholder="Correo electrónico" 
          className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          className="w-full p-3 border border-gray-300 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-red-500"
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="flex justify-between mb-6">
          <label className="flex items-center">
            <input type="radio" name="userType" value="buyer" className="mr-2" defaultChecked />
            Comprador
          </label>
          <label className="flex items-center">
            <input type="radio" name="userType" value="seller" className="mr-2" />
            Vendedor
          </label>
        </div>
        <button 
          onClick={() => handleLogin(email, password, document.querySelector('input[name="userType"]:checked').value)}
          className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
        >
          Iniciar Sesión
        </button>
        <p className="text-center mt-4 text-gray-600">
          ¿No tienes cuenta?{' '}
          <button 
            onClick={() => {setShowLogin(false); setShowRegister(true);}}
            className="text-red-600 hover:text-red-800 font-semibold"
          >
            Regístrate aquí
          </button>
        </p>
        <button 
          onClick={() => setShowLogin(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          ×
        </button>
      </div>
    </div>
  );

  const RegisterModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Registrarse como {registerType === 'buyer' ? 'Comprador' : 'Vendedor'}</h2>
        <input 
          type="text" 
          placeholder="Nombre completo" 
          className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
          onChange={(e) => setName(e.target.value)}
        />
        <input 
          type="email" 
          placeholder="Correo electrónico" 
          className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          className="w-full p-3 border border-gray-300 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-red-500"
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="flex justify-between mb-6">
          <label className="flex items-center">
            <input type="radio" name="registerType" value="buyer" className="mr-2" defaultChecked onChange={() => setRegisterType('buyer')} />
            Comprador
          </label>
          <label className="flex items-center">
            <input type="radio" name="registerType" value="seller" className="mr-2" onChange={() => setRegisterType('seller')} />
            Vendedor
          </label>
        </div>
        <button 
          onClick={() => handleRegister(name, email, password, registerType)}
          className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
        >
          Registrarse
        </button>
        <p className="text-center mt-4 text-gray-600">
          ¿Ya tienes cuenta?{' '}
          <button 
            onClick={() => {setShowRegister(false); setShowLogin(true);}}
            className="text-red-600 hover:text-red-800 font-semibold"
          >
            Inicia sesión aquí
          </button>
        </p>
        <button 
          onClick={() => setShowRegister(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          ×
        </button>
      </div>
    </div>
  );

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl md:text-3xl font-bold text-red-600">Textiland</h1>
            <nav className="hidden md:flex space-x-6">
              <button 
                onClick={() => setView('home')} 
                className={`hover:text-red-600 transition-colors ${view === 'home' ? 'text-red-600 font-semibold' : 'text-gray-700'}`}
              >
                Inicio
              </button>
              <button 
                onClick={() => setView('products')} 
                className={`hover:text-red-600 transition-colors ${view === 'products' ? 'text-red-600 font-semibold' : 'text-gray-700'}`}
              >
                Productos
              </button>
              <button 
                onClick={() => setView('cart')} 
                className={`hover:text-red-600 transition-colors ${view === 'cart' ? 'text-red-600 font-semibold' : 'text-gray-700'}`}
              >
                Carrito ({cart.length})
              </button>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            {currentUser ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Hola, {currentUser.name || currentUser.email.split('@')[0]}</span>
                <button 
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <div className="flex space-x-2">
                <button 
                  onClick={() => {setShowLogin(true); setRegisterType('buyer');}}
                  className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Iniciar sesión
                </button>
                <button 
                  onClick={() => {setShowRegister(true); setRegisterType('buyer');}}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Registrarse
                </button>
              </div>
            )}
            
            <button 
              onClick={() => setView('cart')}
              className="relative bg-red-100 text-red-600 p-2 rounded-full hover:bg-red-200 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-white border-t">
        <div className="flex justify-around py-2">
          <button 
            onClick={() => setView('home')} 
            className={`flex flex-col items-center py-1 ${view === 'home' ? 'text-red-600' : 'text-gray-600'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            <span className="text-xs">Inicio</span>
          </button>
          <button 
            onClick={() => setView('products')} 
            className={`flex flex-col items-center py-1 ${view === 'products' ? 'text-red-600' : 'text-gray-600'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
              <line x1="8" y1="21" x2="16" y2="21"></line>
              <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
            <span className="text-xs">Productos</span>
          </button>
          <button 
            onClick={() => setView('cart')} 
            className={`flex flex-col items-center py-1 ${view === 'cart' ? 'text-red-600' : 'text-gray-600'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span className="text-xs">Carrito ({cart.length})</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {view === 'home' && (
          <div>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-red-600 to-pink-500 text-white rounded-xl overflow-hidden mb-12">
              <div className="absolute inset-0 bg-black bg-opacity-20"></div>
              <div className="relative container mx-auto px-8 py-20 text-center">
                <h2 className="text-4xl md:text-6xl font-bold mb-6">Descubre la Nueva Forma de Comprar Ropa</h2>
                <p className="text-xl md:text-2xl mb-8 opacity-90">Textiland: La plataforma donde los mejores diseñadores encuentran a sus clientes</p>
                <button 
                  onClick={() => setView('products')}
                  className="bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors transform hover:scale-105"
                >
                  Explorar Colecciones
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
            </section>

            {/* Featured Categories */}
            <section className="mb-12">
              <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Categorías Destacadas</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`p-6 rounded-xl text-center transition-all transform hover:scale-105 ${
                      selectedCategory === category 
                        ? 'bg-red-600 text-white shadow-lg' 
                        : 'bg-white text-gray-700 shadow-md hover:shadow-lg'
                    }`}
                  >
                    <div className="font-bold text-sm md:text-base">{category}</div>
                  </button>
                ))}
              </div>
            </section>

            {/* Featured Products */}
            <section>
              <h3 className="text-3xl font-bold text-gray-800 mb-8">Productos Populares</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {products.slice(0, 4).map(product => (
                  <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
                    <div className="p-6">
                      <h4 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h4>
                      <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-red-600">${product.price}</span>
                        <button 
                          onClick={() => handleAddToCart(product)}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                        >
                          Agregar al carrito
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'products' && (
          <div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">Todos los Productos</h2>
              <div className="flex space-x-4">
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h4>
                    <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-bold text-red-600">${product.price}</span>
                      <span className="text-sm text-gray-500">por {product.seller}</span>
                    </div>
                    <button 
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                    >
                      Agregar al carrito
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'cart' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Tu Carrito de Compras</h2>
            
            {cart.length === 0 ? (
              <div className="text-center py-16">
                <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-4">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <h3 className="text-xl text-gray-600 mb-2">Tu carrito está vacío</h3>
                <p className="text-gray-500 mb-6">Agrega algunos productos para comenzar tus compras</p>
                <button 
                  onClick={() => setView('products')}
                  className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                >
                  Explorar Productos
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="space-y-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex bg-white rounded-xl shadow p-6">
                        <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
                        <div className="ml-6 flex-1">
                          <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                          <p className="text-gray-600 mb-2">Vendido por: {item.seller}</p>
                          <p className="text-2xl font-bold text-red-600">${item.price}</p>
                          <button 
                            onClick={() => handleRemoveFromCart(item.id)}
                            className="mt-4 text-red-600 hover:text-red-800 font-medium"
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Resumen del Pedido</h3>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-bold">${getTotalPrice()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Envío:</span>
                      <span className="font-bold">$0.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Impuestos:</span>
                      <span className="font-bold">$0.00</span>
                    </div>
                    <div className="border-t pt-4">
                      <div className="flex justify-between">
                        <span className="text-xl font-bold text-gray-800">Total:</span>
                        <span className="text-xl font-bold text-red-600">${getTotalPrice()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                    <p className="text-yellow-800 text-sm">
                      <strong>Nota importante:</strong> Textiland cobrará una comisión del 10% sobre cada transacción al vendedor.
                    </p>
                  </div>
                  
                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-red-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors"
                  >
                    Finalizar Compra
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-red-500 mb-4">Textiland</h3>
              <p className="text-gray-300">La mejor plataforma para comprar y vender ropa de calidad en línea.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Para Compradores</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-red-500 transition-colors">Cómo comprar</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Seguridad</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Devoluciones</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Para Vendedores</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-red-500 transition-colors">Cómo vender</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Tarifas y comisiones</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Soporte</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-gray-300">
                <li>soporte@textiland.com</li>
                <li>+54 11 5555-1234</li>
                <li>Buenos Aires, Argentina</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2023 Textiland. Todos los derechos reservados. | Plataforma segura con comisiones por transacción</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {showLogin && <LoginModal />}
      {showRegister && <RegisterModal />}
    </div>
  );
};

export default App;
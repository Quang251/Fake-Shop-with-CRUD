import React, { useState } from 'react';
import { Terminal } from 'lucide-react';

const CommandLogin = ({ onLogin }) => {
  const [command, setCommand] = useState('');
  const [error, setError] = useState('');

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = command.trim().toLowerCase();
    
    if (cmd === 'login admin') {
      onLogin('admin');
    } else if (cmd === 'login user') {
      onLogin('user');
    } else {
      setError('Lệnh không hợp lệ. Thử "login user" hoặc "login admin"');
      setCommand('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-green-400 font-mono flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-4 border-b border-green-800 pb-2">
          <h1 className="text-2xl font-bold flex items-center gap-2"><Terminal size={24}/> SYSTEM ACCESS</h1>
        </div>
        <p className="mb-4 text-sm opacity-80">
          {'>'} Chào mừng đến với hệ thống quản trị Shopee Lite.<br/>
          {'>'} Vui lòng nhập lệnh để xác định quyền truy cập.<br/>
          {'>'} Gợi ý: 'login user' để mua sắm, 'login admin' để quản lý.
        </p>
        
        <form onSubmit={handleCommand} className="flex flex-col gap-2">
          <div className="flex items-center gap-2 bg-black/50 p-3 rounded border border-green-800">
            <span className="text-yellow-400">$</span>
            <input 
              autoFocus
              type="text" 
              className="bg-transparent outline-none w-full text-green-400 placeholder-green-800"
              placeholder="Nhập lệnh tại đây..."
              value={command}
              onChange={(e) => setCommand(e.target.value)}
            />
          </div>
          {error && <p className="text-red-400 text-xs mt-2">{'>'} Error: {error}</p>}
        </form>
      </div>
    </div>
  );
};

export default CommandLogin;
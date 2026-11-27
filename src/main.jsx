import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
// ترتيب الاستيراد مهم: المتغيرات أولاً ثم الستايل العام، علشان باقي الملفات تقدر تستخدمها.
import './styles/variables.css';
import './styles/global.css';
// responsive.css لازم يكون آخر واحد: قواعد الموبايل بتتغلب على قواعد الشاشات الكبيرة بترتيب التحميل.
import './styles/responsive.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

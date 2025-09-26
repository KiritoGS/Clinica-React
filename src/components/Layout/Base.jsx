import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Sidenav from '../Sidenav/Sidenav';
import Navigation from '../Navigation/Navigation';

const Base = ({ 
  children, 
  title = "Open-Source Admin Panel", 
  stylesheets = [], 
  javascripts = [],
  bodyClass = ""
}) => {
  
  useEffect(() => {
    javascripts.forEach(script => {
      if (typeof script === 'string') {
        const scriptElement = document.createElement('script');
        scriptElement.src = script;
        scriptElement.async = true;
        document.body.appendChild(scriptElement);
        
        return () => {
          if (document.body.contains(scriptElement)) {
            document.body.removeChild(scriptElement);
          }
        };
      }
    });
  }, [javascripts]);

  return (
    <>
      <Helmet>
        <html lang="en" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <link rel="canonical" href="https://appseed.us/admin-dashboards/django-dashboard-argon" />
        
        <title>Sistema Clínico - Instituto Tecnológico de Orizaba</title>
        
        {/* Favicon */}
        <link rel="icon" href="/static/assets/img/brand/favicon.png" type="image/png" />
        
        {/* Fonts */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans:300,400,600,700" />
        
        {/* Icons */}
        <link rel="stylesheet" href="/static/assets/vendor/@fortawesome/fontawesome-free/css/all.min.css" type="text/css" />
        
        {/* Stylesheets específicos */}
        {stylesheets.map((stylesheet, index) => (
          <link key={index} rel="stylesheet" href={stylesheet} type="text/css" />
        ))}
        
        {/* Scripts principales */}
        <script src="/static/assets/js/argon.js?v=1.2.0"></script>
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js"></script>
        
        {/* Body class */}
        <body className={bodyClass} />
      </Helmet>

      <div className={`base-container ${bodyClass}`}>
        {/* Sidenav */}
        <Sidenav />

        {/* Main Content */}
        <div className="main-content" id="panel">
          {/* Navigation */}
          <Navigation />
          
          {/* Content */}
          <div className="content-wrapper">
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

export default Base;

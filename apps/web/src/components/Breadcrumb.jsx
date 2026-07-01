
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { breadcrumbListSchema } from '@/utils/schemas.js';

function Breadcrumb() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // If we're on the homepage, don't show breadcrumbs
  if (pathnames.length === 0) return null;

  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    ...pathnames.map((value, index) => {
      const to = `/${pathnames.slice(0, index + 1).join('/')}`;
      const name = value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' ');
      return { name, path: to };
    })
  ];

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbListSchema(breadcrumbItems))}
        </script>
      </Helmet>
      
      <nav aria-label="Breadcrumb" className="bg-muted py-3 px-4 border-b border-border">
        <div className="container-custom flex items-center text-sm">
          <ol className="flex items-center space-x-2">
            <li>
              <Link 
                to="/" 
                className="text-muted-foreground hover:text-primary transition-colors flex items-center"
                aria-label="Go to Home page"
              >
                <Home className="w-4 h-4" />
              </Link>
            </li>
            {pathnames.map((value, index) => {
              const isLast = index === pathnames.length - 1;
              const to = `/${pathnames.slice(0, index + 1).join('/')}`;
              const title = value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' ');

              return (
                <li key={to} className="flex items-center">
                  <ChevronRight className="w-4 h-4 text-muted-foreground mx-1" />
                  {isLast ? (
                    <span 
                      className="text-foreground font-medium"
                      aria-current="page"
                    >
                      {title}
                    </span>
                  ) : (
                    <Link 
                      to={to} 
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`Go to ${title} page`}
                    >
                      {title}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}

export default Breadcrumb;

// import { provideRouter } from '@angular/router';
// import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
// import { AutoRefreshTokenService, INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG, includeBearerTokenInterceptor, provideKeycloak, UserActivityService, withAutoRefreshToken } from 'keycloak-angular';

// import { routes } from './app.routes';
// import { provideHttpClient, withInterceptors } from '@angular/common/http';

// export const provideKeycloakAngular = () =>
//     provideKeycloak({
//       config: {
//         realm: 'EnigmaEraMedia',
//         url: 'http://localhost:8080',
//         clientId: 'fitness-app-frontend'
//       },
//       initOptions: {
//         onLoad: 'login-required',
//         silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html'
//       },
//       features: [
//         withAutoRefreshToken({
//           onInactivityTimeout: 'logout',
//           sessionTimeout: 60000
//         })
//       ],
//       providers: [AutoRefreshTokenService, UserActivityService]
// });

// export const appConfig: ApplicationConfig = {
//   providers: [
//     { provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG, useValue: includeBearerTokenInterceptor },
//     provideKeycloakAngular(),
//     provideZoneChangeDetection({ eventCoalescing: true }), 
//     provideRouter(routes),
//     provideHttpClient(withInterceptors([includeBearerTokenInterceptor]))
//   ]
// };

import { provideRouter } from '@angular/router';
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { AutoRefreshTokenService, INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG, includeBearerTokenInterceptor, provideKeycloak, UserActivityService, withAutoRefreshToken } from 'keycloak-angular';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

export const provideKeycloakAngular = () =>
    provideKeycloak({
      config: {
        realm: 'EnigmaEraMedia',
        url: 'http://localhost:8080',
        clientId: 'fitness-app-frontend'
      },
      initOptions: {
        onLoad: 'login-required',
        silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html'
      },
      features: [
        withAutoRefreshToken({
          onInactivityTimeout: 'logout',
          sessionTimeout: 60000
        })
      ],
      providers: [AutoRefreshTokenService, UserActivityService]
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideKeycloakAngular(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([includeBearerTokenInterceptor])),
    
    // ✅ Fix: Provide a valid config for INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG
    {
      provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
      useValue: [
        {
          urlPattern: /^https:\/\/localhost:7075\/api\/.*$/, // ✅ Match backend API calls
          httpMethod: 'ANY', // Apply to all HTTP methods (GET, POST, etc.)
          include: true, // Ensure token is included
          authorizationHeaderName: 'Authorization', // Default header
          bearerPrefix: 'Bearer' // Default prefix
        }
      ]
    }
  ]
};

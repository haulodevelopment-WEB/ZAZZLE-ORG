/**
 * ZAZZLE SALON - CENTRAL API CONFIGURATION
 * Set API_BASE_URL to your separately hosted Spring Boot backend URL
 * (e.g. "https://api.yourdomain.com") when deploying frontend on GitHub Pages.
 * Leave empty ("") when backend is not yet connected.
 */
(function (global) {
  'use strict';

  const existing = global.ZAZZLE_CONFIG || {};
  const rawBaseUrl = typeof existing.API_BASE_URL === 'string' ? existing.API_BASE_URL.trim() : '';
  const normalizedBaseUrl = rawBaseUrl.replace(/\/+$/, '');

  global.ZAZZLE_CONFIG = Object.freeze({
    API_BASE_URL: normalizedBaseUrl,
    FALLBACK_PHONE: '+91 88706 66677',
    isConfigured: function () {
      return normalizedBaseUrl.length > 0;
    },
    apiUrl: function (path) {
      if (!normalizedBaseUrl) return '';
      const cleanPath = String(path || '').replace(/^\/+/, '');
      return `${normalizedBaseUrl}/${cleanPath}`;
    }
  });
})(window);

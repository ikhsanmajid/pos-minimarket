FROM php:8.3-apache

# Install system dependencies, Postgres/MySQL drivers, Composer & Node.js
RUN apt-get update && apt-get install -y git unzip libpq-dev libzip-dev curl \
    && docker-php-ext-install pdo pdo_pgsql pdo_mysql zip \
    && curl -sS https://getcomposer.org | php -- --install-dir=/usr/local/bin --filename=composer \
    && curl -fsSL https://nodesource.com | bash - \
    && apt-get install -y nodejs

# Point Apache to Laravel's /public folder
ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN a2enmod rewrite

WORKDIR /var/www/html
COPY . .

# Install PHP & JS packages and compile Inertia/React assets
RUN composer install --no-dev --optimize-autoloader
RUN npm ci && npm run build

# Set proper folder permissions
RUN chown -R www-data:www-data storage bootstrap/cache

# Cache configs, run migrations, and start Apache
CMD php artisan config:cache && php artisan route:cache && php artisan view:cache && php artisan migrate --force && apache2-foreground

module.exports = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/xian',
        destination: 'http://147.47.132.116:8008/index.html',
      },
      {
        source: '/xian/:path*',
        destination: 'http://147.47.132.116:8008/:path*',
      },
    ]
  },
}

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
        destination: 'http://ccw-lab.3dv.kr:8008/index.html',
      },
      {
        source: '/xian/:path*',
        destination: 'http://ccw-lab.3dv.kr:8008/:path*',
      },
    ]
  },
}

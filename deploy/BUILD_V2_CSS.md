# Membangun ulang bootstrap.v2.min.css (CSS Bootstrap yang dipangkas untuk beranda v2)

File `website/static/website/vendor/bootstrap/css/bootstrap.v2.min.css` dibuat dengan PurgeCSS dari
`bootstrap.min.css`: hanya kelas yang dipakai template `website/v2/*.html` dan JS-nya.
Jika Anda menambah kelas Bootstrap baru di template v2, bangun ulang:

    npm i purgecss
    # sesuaikan path di deploy/purgecss.config.js, lalu:
    node -e "const {PurgeCSS}=require('purgecss');new PurgeCSS().purge(require('./deploy/purgecss.config.js')).then(r=>require('fs').writeFileSync('website/static/website/vendor/bootstrap/css/bootstrap.v2.min.css',r[0].css))"

Ikon: `vendor/bootstrap-icons-mdi/` berisi font ikon yang hanya memuat 22 ikon yang dipakai v2
(dibuat dengan fonttools `pyftsubset`). Untuk ikon baru, tambahkan di skrip subset atau pakai
`vendor/bootstrap-icons/bootstrap-icons.min.css` (lengkap).

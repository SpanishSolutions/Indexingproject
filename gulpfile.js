const gulp = require('gulp');
const watch = require('gulp-watch');
const fs = require('fs');

const changelogFile = 'CHANGELOG.md';

gulp.task('generate-changelog', function () {
    watch('docs/**/*.md', { ignoreInitial: false }, function (vinyl) {
        const timestamp = new Date().toISOString();
        const message = `- [${timestamp}] ${vinyl.event}: ${vinyl.relative}\n`;
        fs.appendFileSync(changelogFile, message);
    });
});
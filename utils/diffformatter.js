function formatter() {
    this.format = function(param) {
        if (isNaN(param)) return param;

        let diffi = param.toString();
        const sign = diffi.startsWith('-') ? '-' : '';
        const digits = diffi.replace(/^[+-]/, '').split('.')[0];

        if (digits.length < 5)
            return diffi;

        const units = ['', 'K', 'M', 'G', 'T', 'P', 'E', 'Z', 'Y'];
        const exponent = Math.min(Math.floor((digits.length - 1) / 3), units.length - 1);
        const headLength = digits.length - exponent * 3;
        const scaled = Number(digits.slice(0, headLength) + '.' + digits.slice(headLength));

        return sign + scaled.toFixed(3) + ' ' + units[exponent];
    }
}

module.exports = formatter;

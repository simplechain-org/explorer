function formatter() {
    this.format = function(hexx) {
        if (hexx == null) return '';

        var hex = hexx.toString().replace(/^0x/i, ''); //force conversion, strip prefix

        var str = '';
        for (var i = 0; i < hex.length; i += 2)
            str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));

        return str;
    }
  }
  module.exports = formatter;

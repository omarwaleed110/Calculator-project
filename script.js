function display(val) {
    document.getElementById("result").value += val;
}

function clearScreen() {
    document.getElementById("result").value = "";
}

// الدالة دي اللي بتحسب كل العمليات الحسابية دفعة واحدة
function calculate() {
    let p = document.getElementById("result").value;
    try {
        // eval هي اللي بتنفذ النص المكتوب كعملية رياضية
        let q = eval(p);
        document.getElementById("result").value = q;
    } catch (err) {
        document.getElementById("result").value = "Error";
    }
}

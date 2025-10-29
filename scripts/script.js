
const toggleBars = document.querySelectorAll('.toggle-bar');

toggleBars.forEach(bar => {
    const toggle = bar.querySelector('.toggle'); // only this bar's toggle
    bar.addEventListener('click', () => {
        toggle.classList.toggle('toggle-moved'); // toggle on/off
        bar.classList.toggle('bg-gray-300')
        //bar.style.backgroundColor = 'gray'
        if(toggle.classList.contains('toggle-moved')){
            bar.classList.remove('bg-red-300');
            bar.classList.add('bg-gray-300')
        }else{
            bar.classList.remove('bg-gray-300')
            bar.classList.add('bg-red-300')
        }
    });
});

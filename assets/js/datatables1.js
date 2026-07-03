/* new DataTable('#example'); */


new DataTable('#example', {
    responsive: true,
    buttons: [
        {
            extend: 'copy',
            text: 'نسخ'
        },{
            extend: 'excel',
            text: 'اكسل'
        },{
            extend: 'pdf',
            text: 'ملف pdf'
        },{
            extend: 'print',
            text: 'طباعة'
        },
        
    ],
    layout: {
        topStart: 'buttons'
    }
});

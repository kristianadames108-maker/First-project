document.write('<table border="1">')
    for (let a = 1; a <=25; a++ ) { 
        document.write ("<tr>");
            for (let i = 1; i <= 25; i++)
             document.write ("<td>" + i * a + "</td>")
        document.write("</tr>");
    }
    document.write("</table>")
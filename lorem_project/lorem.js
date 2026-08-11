const text=[`Lorem ipsum dolor sit amet consectetur adipisicing elit.
     Optio fugiat voluptates laborum vitae aspernatur nam asperiores atque animi, commodi corporis.
      Mollitia unde asperiores quasi delectus esse reprehenderit natus error modi.`,
`Voluptate sapiente quaerat, suscipit quis numquam rerum odit sunt rem deserunt ducimus vero cupiditate reiciendis,
 amet eligendi ad recusandae? Veritatis adipisci fuga, iusto nihil ab rem ullam alias quidem ea.
Et ratione commodi vitae, quas molestiae consequatur ipsam nemo, quasi fuga minima amet. `,
`Modi unde consectetur delectus omnis dicta quos nihil. Magni mollitia quam dolores.
 Cum deserunt enim quaerat dolore?
Sunt reprehenderit repellat modi amet, eveniet impedit quis recusandae natus error a possimus 
obcaecati provident eius repudiandae enim, rerum quaerat reiciendis maiores consequatur! `, 
`Vitae ipsum blanditiis expedita tempora exercitationem magni.
Optio, doloremque. Molestiae ratione eum expedita tenetur minima hic maiores ex reiciendis neque magnam magni, 
perferendis, mollitia deserunt, distinctio error sapiente accusantium soluta accusamus facere eveniet nihil est.
 Provident, iure.`,
`Quia ab enim aperiam ratione facere at corporis perferendis mollitia deleniti laborum delectus ad voluptas 
nesciunt inventore sunt laboriosam nostrum laudantium, earum doloremque dicta rem sint aliquam itaque atque?
 Beatae?`,
`Aliquam nemo ex accusantium atque quod corrupti, quo beatae praesentium tempore consectetur possimus harum
 aperiam ipsum facilis rerum expedita. Quisquam quae voluptates, laudantium dolore repellat sint corporis ipsa 
quidem. Laboriosam?`,
`Earum dolorum unde minus reiciendis odio fugiat necessitatibus aliquam corrupti atque, nesciunt eum 
distinctio quos totam maiores. Minima itaque dolorem, quia aliquid molestias facilis tenetur in explicabo dolorum.
 Exercitationem, perferendis?`,
`A, provident dolorum incidunt molestias dolores inventore animi? Nihil aspernatur possimus mollitia fuga assumenda
 deleniti reiciendis delectus eos doloremque perferendis ipsum, at aliquam nesciunt rerum voluptates, iure culpa 
 blanditiis enim?`,
`Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe temporibus error blanditiis totam 
ipsum sunt quod, dolore a nulla doloribus maiores. Esse ipsum sint nam saepe facilis modi, quasi unde?`,
`Eveniet magnam modi magni repudiandae quo necessitatibus voluptate eos qui eum praesentium numquam nihil facere,
 ratione iusto officia aliquam delectus quos illo vitae, ipsum assumenda porro aliquid aut accusamus.` ,`Nisi.
Optio porro neque sint eligendi? Nam impedit quo sed perferendis totam quae aspernatur ipsum molestiae id vero 
provident minima error, reiciendis ipsam voluptatem illo fugiat ipsa cum! Accusantium, facere possimus?`,
`Sapiente quae eligendi harum iste et dolorem ex. Tempore cumque ipsum similique, optio quod eaque. Possimus, facilis consequatur commodi nemo, inventore tempora beatae deserunt voluptatum aut cupiditate aliquid repellat autem!`
]



const button=document.querySelector('.btn');
const foot=document.querySelector('.footer');
const dd=document.querySelector('.dropdown');

button.addEventListener('click',function(e){
const value=parseInt(dd.value);
console.log(value);
   
    if(isNaN(value)||value<0){
        alert("Enter a valid number!");
    }
    else{
 foot.innerText=`${text[value]}`;
    }
    
});
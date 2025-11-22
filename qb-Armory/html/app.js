var cart = [];
var total = 0;
var PlayerData = null;

var currentSearch = "";
var currentFilter = "all";

/* إعادة بناء السلة + التوتال */
function rebuildCart() {
    total = 0;
    $('.app-right').empty();

    cart.forEach(function (element) {
        total += parseInt(element.price) * element.amount;

        $('.app-right').append(`
            <div class="box" item="${element.item}">
                <img class="img-itmes s3" src="${element.img}">
                <span class="text-naber">${element.amount}x</span>
                <span class="text-nameitmes we2">${element.label}</span>
                <div class="box-interact">
                    <div class="box- AddOne" item="${element.item}">
                        <i class="icon5 fa-solid fa-plus"></i>
                    </div>
                    <div class="box- RemoveOne" item="${element.item}">
                        <span class="text-add" style="color: #ffffff8f;">-</span>
                    </div>
                    <div class="box- RemoveAllItem" item="${element.item}">
                        <i class="icon5 fa-solid fa-trash"></i>
                    </div>
                </div>
            </div>
        `);
    });

    // عدد العناصر في السلة
    $('.cart-count').html(`${cart.length} item${cart.length !== 1 ? 's' : ''}`);

    if (PlayerData && PlayerData.money) {
        if (total > (PlayerData.money.cash || 0)) {
            $('.cash').addClass('disabled');
        } else {
            $('.cash').removeClass('disabled');
        }

        if (total > (PlayerData.money.bank || 0)) {
            $('.bank').addClass('disabled');
        } else {
            $('.bank').removeClass('disabled');
        }
    }

    $('.text-total').html(`Total : ${total}$`);
}

/* فلترة + بحث */
function applyFilters() {
    $('.box-itmes').each(function () {
        var label = ($(this).attr('label') || "").toLowerCase();
        var category = $(this).attr('category') || "other";

        var matchesSearch = !currentSearch || label.includes(currentSearch);
        var matchesFilter = (currentFilter === "all" || category === currentFilter);

        if (matchesSearch && matchesFilter) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
}

/* إغلاق الواجهة */
function closeUI() {
    $.post(`https://${GetParentResourceName()}/closeFucs`, JSON.stringify({}), function (cb) {
        if (cb) {
            $('.container').hide();
            cart = [];
            total = 0;
            currentSearch = "";
            currentFilter = "all";
            $('.text-total').html(`Total : 0$`);
            $('.app-store').empty();
            $('.app-right').empty();
            $('.cart-count').html('0 items');
        }
    });
}

/* استقبال من السيرفر */
window.addEventListener('message', function (event) {
    let action = event.data.action;
    if (action === 'show') {

        cart = [];
        total = 0;
        currentSearch = "";
        currentFilter = "all";

        PlayerData = event.data.PlayerData;
        var Items = event.data.Items;

        $('.text-total').html(`Total : 0$`);
        $('.o-search').val('');
        $('.cart-count').html('0 items');
        $('.app-right').empty();

        $('.filter-btn').removeClass('active');
        $('.filter-btn[data-cat="all"]').addClass('active');

        $('.app-store').empty();

        // تعبئة العناصر
        for (let i = 0; i < event.data.items.length; i++) {
            var item = event.data.items[i];
            var sharedItem = Items[item.name];

            if (item && item.name && sharedItem) {
                var img = `nui://qb-inventory/html/images/${sharedItem.image}`;

                if (PlayerData.job.grade.level >= item.grades[0] &&
                    PlayerData.job.grade.level <= item.grades[1] && img) {

                    var category = item.category || "other";

                    $('.app-store').append(`
                        <div class="box-itmes"
                             item="${item.name}"
                             label="${sharedItem.label}"
                             price="${item.price}"
                             img="${img}"
                             category="${category}">
                             
                            <div class="interactions-box">
                                <div class="box-add price">
                                    <span class="text-add pricee">${item.price}$</span>
                                </div>
                                <div class="box-add add-btn">
                                    <span class="text-add">+</span>
                                </div>
                            </div>

                            <img class="img-itmes" src="${img}">
                            <span class="text-nameitmes">${sharedItem.label}</span>
                        </div>
                    `);
                }
            }
        }

        $('.container').show();
        applyFilters();
    }
});

/* إضافة آيتم للسلة */
function addToCart(itemName, label, price, img) {
    var index = cart.findIndex(function (element) { return element.item === itemName; });
    if (index === -1) {
        cart.push({ item: itemName, price: price, amount: 1, label: label, img: img });
    } else {
        cart[index].amount += 1;
    }
    rebuildCart();
}

/* كليك على زر + في المتجر */
$(document).on('click', '.box-add.add-btn', function () {
    var parent = $(this).closest('.box-itmes');
    var item = parent.attr('item');
    var label = parent.attr('label');
    var price = parent.attr('price');
    var img = parent.attr('img');

    addToCart(item, label, price, img);
});

/* زيادة واحدة من السلة */
$(document).on('click', '.AddOne', function () {
    var item = $(this).attr('item');
    var index = cart.findIndex(function (element) { return element.item === item; });
    if (index !== -1) {
        cart[index].amount += 1;
        rebuildCart();
    }
});

/* إنقاص واحدة من السلة */
$(document).on('click', '.RemoveOne', function () {
    var item = $(this).attr('item');
    var index = cart.findIndex(function (element) { return element.item === item; });
    if (index !== -1) {
        cart[index].amount -= 1;
        if (cart[index].amount < 1) {
            cart.splice(index, 1);
        }
        rebuildCart();
    }
});

/* حذف الآيتم بالكامل */
$(document).on('click', '.RemoveAllItem', function () {
    var item = $(this).attr('item');
    cart = cart.filter(function (element) { return element.item !== item; });
    rebuildCart();
});

/* دفع كاش / بنك */
$(document).on('click', '.box-cash', function () {
    var type = $(this).hasClass('cash') ? 'cash' : 'bank';
    if (!type || total <= 0 || $(this).hasClass('disabled')) return;

    $.post(`https://${GetParentResourceName()}/buyWuth`,
        JSON.stringify({ type: type, cart: cart, total: total }),
        function (cb) {
            if (cb) {
                $('.container').hide();
                $('.app-store').empty();
                $('.app-right').empty();
                cart = [];
                total = 0;
            }
        });
});

/* البحث */
$(document).on('input', '.o-search', function () {
    currentSearch = ($(this).val() || "").toLowerCase();
    applyFilters();
});

/* الفلاتر */
$(document).on('click', '.filter-btn', function () {
    var cat = $(this).attr('data-cat') || "all";
    currentFilter = cat;
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    applyFilters();
});

/* زر X */
$(document).on('click', '#exit-btn', function () {
    closeUI();
});

/* زر ESC من الكيبورد */
$(document).keydown(function (e) {
    if (e.keyCode === 27) {
        closeUI();
    }
});

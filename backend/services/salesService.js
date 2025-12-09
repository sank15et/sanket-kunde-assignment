const { pool } = require("../db");

const PAGE_SIZE = 10;

async function querySales(query) {
  let {
    search = "",
    region,
    gender,
    ageMin,
    ageMax,
    category,
    paymentMethod,
    dateFrom,
    dateTo,
    sort = "date_desc",
    page = 1,
  } = query;

  const where = [];
  const params = [];

  // SEARCH -> Customer Name or Phone Number
  if (search.trim()) {
    where.push("(`Customer Name` LIKE ? OR `Phone Number` LIKE ?)");
    params.push(`%${search}%`, `%${search}%`);
  }

  // REGION FILTER
  if (region) {
    const list = region.split(",");
    where.push(`\`Customer Region\` IN (${list.map(() => "?").join(",")})`);
    params.push(...list);
  }

  // GENDER FILTER
  if (gender) {
    const list = gender.split(",");
    where.push(`\`Gender\` IN (${list.map(() => "?").join(",")})`);
    params.push(...list);
  }

  // AGE RANGE
  if (ageMin) {
    where.push("`Age` >= ?");
    params.push(Number(ageMin));
  }
  if (ageMax) {
    where.push("`Age` <= ?");
    params.push(Number(ageMax));
  }

  // CATEGORY
  if (category) {
    const list = category.split(",");
    where.push(`\`Product Category\` IN (${list.map(() => "?").join(",")})`);
    params.push(...list);
  }

  // PAYMENT METHOD
  if (paymentMethod) {
    const list = paymentMethod.split(",");
    where.push(`\`Payment Method\` IN (${list.map(() => "?").join(",")})`);
    params.push(...list);
  }

  // DATE RANGE
  if (dateFrom) {
    where.push("`Date` >= ?");
    params.push(dateFrom);
  }
  if (dateTo) {
    where.push("`Date` <= ?");
    params.push(dateTo);
  }

  const whereSQL = where.length ? "WHERE " + where.join(" AND ") : "";

  // SORTING
  let orderSQL = "ORDER BY `Date` DESC";
  if (sort === "quantity_asc") orderSQL = "ORDER BY `Quantity` ASC";
  if (sort === "quantity_desc") orderSQL = "ORDER BY `Quantity` DESC";
  if (sort === "name_asc") orderSQL = "ORDER BY `Customer Name` ASC";

  const pageNum = Number(page) || 1;
  const offset = (pageNum - 1) * PAGE_SIZE;

  // TOTAL COUNT
  const [countRows] = await pool.query(
    `SELECT COUNT(*) AS total FROM truestate_assignment_dataset ${whereSQL}`,
    params
  );
  const total = countRows[0].total;

  // DATA FETCH
  const [rows] = await pool.query(
    `
    SELECT 
      \`Date\` AS date,
      \`Customer Name\` AS customerName,
      \`Phone Number\` AS phoneNumber,
      \`Product Category\` AS productCategory,
      \`Quantity\` AS quantity,
      \`Final Amount\` AS finalAmount,
      \`Payment Method\` AS paymentMethod
    FROM truestate_assignment_dataset
    ${whereSQL}
    ${orderSQL}
    LIMIT ? OFFSET ?
    `,
    [...params, PAGE_SIZE, offset]
  );

  return { data: rows, total, page: pageNum, pageSize: PAGE_SIZE };
}

module.exports = { querySales };

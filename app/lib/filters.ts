export function titleCase(str: string) {
    return str[0].toUpperCase() + str.slice(1).toLowerCase(); 
  }

export const createFilterObject = (filterKey: string, filterValue: string) => {
    const variantOption = filterKey.match(/^filter\.v\.option\.(.*)$/i)
    if (variantOption) {
      const variantName = titleCase(variantOption[1]);
      return {
        variantOption: {
          name: variantName,
          value: filterValue,
        },
      };
    }
    switch (filterKey) {
      case "filter.v.availability":
        return { available: filterValue === "1" };
      case "filter.p.product_type":
        return { productType: filterValue };
      case "filter.p.tag":
        return { tag: filterValue };
      case "filter.p.vendor":
        return { productVendor: filterValue };
      default:
        return null;
    }
  };
/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = new Collection({
    "id": "pbc_contact_submissions",
    "name": "contact_submissions",
    "type": "base",
    "system": false,
    "createRule": "",
    "listRule": "@request.auth.role = 'admin'",
    "viewRule": "@request.auth.role = 'admin'",
    "updateRule": null,
    "deleteRule": null,
    "indexes": [],
    "fields": [
      {
        "autogeneratePattern": "[a-z0-9]{15}",
        "hidden": false,
        "id": "text6716382312",
        "max": 15,
        "min": 15,
        "name": "id",
        "pattern": "^[a-z0-9]+$",
        "presentable": false,
        "primaryKey": true,
        "required": true,
        "system": true,
        "type": "text"
      },
      {
        "hidden": false,
        "id": "text_name",
        "name": "name",
        "type": "text",
        "required": true,
        "presentable": true,
        "primaryKey": false,
        "system": false,
        "autogeneratePattern": "",
        "max": 200,
        "min": 0,
        "pattern": ""
      },
      {
        "hidden": false,
        "id": "text_company",
        "name": "company",
        "type": "text",
        "required": false,
        "presentable": false,
        "primaryKey": false,
        "system": false,
        "autogeneratePattern": "",
        "max": 200,
        "min": 0,
        "pattern": ""
      },
      {
        "hidden": false,
        "id": "email_email",
        "name": "email",
        "type": "email",
        "required": true,
        "presentable": false,
        "primaryKey": false,
        "system": false,
        "exceptDomains": [],
        "onlyDomains": []
      },
      {
        "hidden": false,
        "id": "text_phone",
        "name": "phone",
        "type": "text",
        "required": false,
        "presentable": false,
        "primaryKey": false,
        "system": false,
        "autogeneratePattern": "",
        "max": 50,
        "min": 0,
        "pattern": ""
      },
      {
        "hidden": false,
        "id": "text_service",
        "name": "service",
        "type": "text",
        "required": false,
        "presentable": false,
        "primaryKey": false,
        "system": false,
        "autogeneratePattern": "",
        "max": 200,
        "min": 0,
        "pattern": ""
      },
      {
        "hidden": false,
        "id": "text_message",
        "name": "message",
        "type": "text",
        "required": true,
        "presentable": false,
        "primaryKey": false,
        "system": false,
        "autogeneratePattern": "",
        "max": 5000,
        "min": 0,
        "pattern": ""
      },
      {
        "hidden": false,
        "id": "autodate_created",
        "name": "created",
        "type": "autodate",
        "onCreate": true,
        "onUpdate": false,
        "presentable": false,
        "system": false
      },
      {
        "hidden": false,
        "id": "autodate_updated",
        "name": "updated",
        "type": "autodate",
        "onCreate": true,
        "onUpdate": true,
        "presentable": false,
        "system": false
      }
    ]
  });

  try {
    return app.save(collection);
  } catch (e) {
    if (e.message.includes("Collection name must be unique")) {
      console.log("contact_submissions collection already exists, skipping");
      return;
    }
    throw e;
  }
}, (app) => {
  try {
    const collection = app.findCollectionByNameOrId("pbc_contact_submissions");
    return app.delete(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      return;
    }
    throw e;
  }
});
